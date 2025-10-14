import os
import sqlite3
from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename
import google.generativeai as genai
from PIL import Image
from dotenv import load_dotenv
from datetime import datetime
import cloudinary
import cloudinary.uploader

load_dotenv()

# Gemini AI ko configure karein (optional)
GEMINI_CONFIGURED = False
try:
    api_key = os.environ.get("GOOGLE_API_KEY")
    if api_key:
        genai.configure(api_key=api_key)
        GEMINI_CONFIGURED = True
        print("Gemini AI configured.")
    else:
        print("GOOGLE_API_KEY not set — Gemini AI disabled.")
except Exception as e:
    print(f"Gemini configuration error: {e}")
    GEMINI_CONFIGURED = False

# Cloudinary ko configure karein (optional)
CLOUDINARY_CONFIGURED = False
try:
    cloud_name = os.environ.get("CLOUDINARY_CLOUD_NAME")
    api_key = os.environ.get("CLOUDINARY_API_KEY")
    api_secret = os.environ.get("CLOUDINARY_API_SECRET")
    if cloud_name and api_key and api_secret:
        cloudinary.config(
            cloud_name=cloud_name,
            api_key=api_key,
            api_secret=api_secret,
            secure=True,
        )
        CLOUDINARY_CONFIGURED = True
        print("Cloudinary configured.")
    else:
        print("Cloudinary credentials not fully provided — uploads disabled.")
except Exception as e:
    print(f"Cloudinary configuration error: {e}")
    CLOUDINARY_CONFIGURED = False


ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'mp4', 'mov'}

app = Flask(__name__)
# Allow API requests from any origin for simplicity (adjust for production security).
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=False)

# Ab local upload folder ki zaroorat nahi
# UPLOAD_FOLDER = 'uploads'
# app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
# os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def get_db_connection():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row
    return conn

def analyze_image_with_gemini(image_url, loan_purpose):
    """Gemini AI ka use karke Cloudinary URL se image ko analyze karta hai."""
    print(f"Analyzing image from URL: {image_url} for purpose: {loan_purpose}")
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash-latest')
        
        # NOTE: Gemini abhi seedhe image URLs ko support nahi karta hai
        # Hum pehle image download karenge, fir analyze karenge
        # Iske liye 'requests' library ki zaroorat hogi
        import requests
        from io import BytesIO

        response = requests.get(image_url)
        img = Image.open(BytesIO(response.content))

        prompt = f"Analyze the image. The user took this for a loan for '{loan_purpose}'. Does the image contain anything relevant to this purpose? Answer with only 'Yes' or 'No'."
        
        response = model.generate_content([prompt, img])
        
        ai_response = response.text.strip().capitalize()
        print(f"Gemini response: {ai_response}")

        if "Yes" in ai_response:
            return "Yes"
        else:
            return "No"
            
    except Exception as e:
        print(f"Error during Gemini analysis: {e}")
        return "Error"

@app.route("/api/loans")
def get_loans():
    conn = get_db_connection()
    loans_cursor = conn.execute('SELECT * FROM loans').fetchall()
    conn.close()
    loans = [dict(row) for row in loans_cursor]
    return jsonify(loans)

@app.route("/api/login", methods=['POST'])
def login():
    data = request.get_json()
    phone = data.get('phone')
    password = data.get('password')

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE phone = ?', (phone,)).fetchone()
    conn.close()

    if user and user['password'] == password:
        return jsonify({"success": True, "message": "Login successful!"})
    else:
        return jsonify({"success": False, "message": "Invalid phone number or password."}), 401

@app.route("/api/submit_proof", methods=['POST'])
def submit_proof():
    data = request.get_json()
    loan_id = data.get('loanId')
    location = data.get('location')
    timestamp = data.get('timestamp')
    # Ab humein file ke naam nahi, Cloudinary ke URLs milenge
    proof_urls = data.get('uploadedProofs', []) 
    
    if not loan_id:
        return jsonify({"success": False, "message": "Loan ID is required."}), 400

    conn = get_db_connection()
    
    try:
        proof_urls_string = ",".join(proof_urls)
        conn.execute(
            'UPDATE loans SET location = ?, uploadedAt = ?, requiresVerification = ?, status = ?, uploadedProofs = ?, verificationStep = ? WHERE id = ?',
            (location, timestamp, 0, 'pending', proof_urls_string, 'uploaded', loan_id)
        )
        conn.commit()

        loan = conn.execute('SELECT purpose FROM loans WHERE id = ?', (loan_id,)).fetchone()
        if not loan:
            return jsonify({"success": False, "message": "Loan ID not found."}), 404
        loan_purpose = loan['purpose']

        ai_validation_result = "Skipped"
        # Ab hum URL se image files dhoondhenge
        image_urls = [url for url in proof_urls if any(ext in url for ext in ['png', 'jpg', 'jpeg', 'gif'])]

        if image_urls:
            # Sirf pehli image ko analyze kareinge
            ai_validation_result = analyze_image_with_gemini(image_urls[0], loan_purpose)
        
        ai_timestamp = datetime.now().strftime("%d %b %Y, %I:%M %p")
        conn.execute(
            'UPDATE loans SET ai_validation = ?, aiValidatedAt = ?, verificationStep = ? WHERE id = ?',
            (ai_validation_result, ai_timestamp, 'ai-validation', loan_id)
        )
        conn.commit()

    except Exception as e:
        print(f"Database update error: {e}")
        conn.rollback()
        return jsonify({"success": False, "message": "Failed to update database."}), 500
    finally:
        conn.close()

    return jsonify({"success": True, "message": "Proof submitted and AI validation complete."})


@app.route('/api/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"success": False, "message": "No file part in the request."}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({"success": False, "message": "No selected file."}), 400
        
    if file and allowed_file(file.filename):
        try:
            # Cloudinary par upload karein
            upload_result = cloudinary.uploader.upload(file, resource_type="auto")
            # Humein file ka secure URL milega
            file_url = upload_result.get('secure_url')
            print(f"File uploaded to Cloudinary: {file_url}")
            # Frontend ko local filename ke bajaye URL return karein
            return jsonify({"success": True, "filename": file_url})
        except Exception as e:
            print(f"Cloudinary upload error: {e}")
            return jsonify({"success": False, "message": "Failed to upload to cloud storage."}), 500
    else:
        return jsonify({"success": False, "message": "File type not allowed."}), 400

if __name__ == "__main__":
    # When deployed (e.g., Render), bind to 0.0.0.0 and use the PORT env var
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", 5000))
    app.run(host=host, port=port, debug=True)