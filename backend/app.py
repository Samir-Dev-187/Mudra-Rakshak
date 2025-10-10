import os
import sqlite3
from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename
import google.generativeai as genai
from PIL import Image
from dotenv import load_dotenv
load_dotenv()

# Gemini AI ko configure karein
try:
    genai.configure(api_key=os.environ["GOOGLE_API_KEY"])
except KeyError:
    print("API Key not found. Make sure you have a .env file with GOOGLE_API_KEY set.")
    exit()

UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'mp4', 'mov'}

app = Flask(__name__)
CORS(app, origins=["https://mudra-rakshak.vercel.app"], supports_credentials=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# YEH NAYI LINE ADD HUI HAI
# Server start hone par 'uploads' folder check karega aur agar nahi hai toh bana dega
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def get_db_connection():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row 
    return conn

def analyze_image_with_gemini(image_path, loan_purpose):
    """Gemini AI ka use karke image ko analyze karta hai."""
    print(f"Analyzing image: {image_path} for purpose: {loan_purpose}")
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash-latest')
        img = Image.open(image_path)
        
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
    proof_files = data.get('uploadedProofs', [])
    
    if not loan_id:
        return jsonify({"success": False, "message": "Loan ID is required."}), 400

    conn = get_db_connection()
    
    # Loan purpose database se fetch karein
    loan = conn.execute('SELECT purpose FROM loans WHERE id = ?', (loan_id,)).fetchone()
    if not loan:
        conn.close()
        return jsonify({"success": False, "message": "Loan ID not found."}), 404
    loan_purpose = loan['purpose']

    # AI Validation
    ai_validation_passed = "Skipped" # Default agar koi image nahi hai
    image_files = [f for f in proof_files if f.rsplit('.', 1)[1].lower() in {'png', 'jpg', 'jpeg', 'gif'}]

    if image_files:
        # Sirf pehli image ko check kareinge
        first_image_path = os.path.join(app.config['UPLOAD_FOLDER'], image_files[0])
        if os.path.exists(first_image_path):
            ai_result = analyze_image_with_gemini(first_image_path, loan_purpose)
            if ai_result == "Yes":
                ai_validation_passed = "Yes"
            else:
                ai_validation_passed = "No"
    
    proof_files_string = ",".join(proof_files)

    try:
        # Database mein naye 'ai_validation' column ke saath update karein
        # (Aapko init_db.py bhi update karna hoga)
        conn.execute(
            'UPDATE loans SET location = ?, timestamp = ?, requiresVerification = ?, status = ?, uploadedProofs = ?, ai_validation = ? WHERE id = ?',
            (location, timestamp, 0, 'pending', proof_files_string, ai_validation_passed, loan_id)
        )
        conn.commit()
    except Exception as e:
        print(f"Database update error: {e}")
        conn.close() # Error aane par connection band karein
        return jsonify({"success": False, "message": "Failed to update database."}), 500
    finally:
        conn.close()

    return jsonify({"success": True, "message": "Proof submitted and AI validation initiated."})

@app.route('/api/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"success": False, "message": "No file part in the request."}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({"success": False, "message": "No selected file."}), 400
        
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)
        print(f"File saved: {filename}")
        return jsonify({"success": True, "filename": filename})
    else:
        return jsonify({"success": False, "message": "File type not allowed."}), 400

if __name__ == "__main__":
    app.run(debug=True)