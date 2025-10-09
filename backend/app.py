import os
import sqlite3
from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename # File security ke liye import karein

UPLOAD_FOLDER = 'uploads' # Naya folder
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'mp4', 'mov'} # Allowed file types

app = Flask(__name__)
CORS(app)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# --- YEH HELPER FUNCTION NAYA HAI ---
def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# --- Baaki ka code waise hi rahega ---
def get_db_connection():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row 
    return conn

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
    
    if not loan_id:
        return jsonify({"success": False, "message": "Loan ID is required."}), 400

    conn = get_db_connection()
    try:
        conn.execute(
            'UPDATE loans SET location = ?, timestamp = ?, requiresVerification = ?, status = ? WHERE id = ?',
            (location, timestamp, 0, 'pending', loan_id)
        )
        conn.commit()
        conn.close()
        return jsonify({"success": True, "message": "Proof submitted successfully."})
    except Exception as e:
        conn.close()
        print(f"Database update error: {e}")
        return jsonify({"success": False, "message": "Failed to update database."}), 500

# --- YEH NAYA FILE UPLOAD ROUTE HAI ---
@app.route('/api/upload', methods=['POST'])
def upload_file():
    # Check karein ki request me file hai ya nahi
    if 'file' not in request.files:
        return jsonify({"success": False, "message": "No file part in the request."}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({"success": False, "message": "No selected file."}), 400
        
    if file and allowed_file(file.filename):
        # Filename ko secure banayein (e.g., ../../etc/passwd jaisi hacking se bachne ke liye)
        filename = secure_filename(file.filename)
        # File ko 'uploads' folder me save karein
        file.path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file.path)
        print(f"File saved: {filename}")
        # Frontend ko file ka path bhejein
        return jsonify({"success": True, "message": "File uploaded successfully.", "filepath": file.path})
    else:
        return jsonify({"success": False, "message": "File type not allowed."}), 400

if __name__ == "__main__":
    app.run(debug=True)