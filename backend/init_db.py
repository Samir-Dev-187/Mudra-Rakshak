import sqlite3

# Database se connection banayein. Agar file nahi hai, to ban jayegi.
connection = sqlite3.connect('database.db')

# Database cursor banayein taaki hum commands chala sakein
cursor = connection.cursor()

# 1. Users table banayein
cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        name TEXT
    )
''')

# 2. Loans table banayein (naye tracking columns ke saath)
cursor.execute('''
    CREATE TABLE IF NOT EXISTS loans (
        id TEXT PRIMARY KEY,
        amount TEXT NOT NULL,
        disbursalDate TEXT,
        purpose TEXT,
        status TEXT,
        bankName TEXT,
        scheme TEXT,
        location TEXT,
        officerRemarks TEXT,
        requiresVerification BOOLEAN,
        uploadedProofs TEXT,
        ai_validation TEXT,
        verificationStep TEXT,
        uploadedAt TEXT,
        aiValidatedAt TEXT,
        officerReviewedAt TEXT,
        finalizedAt TEXT
    )
''')

print("Tables created successfully.")

# 3. Sample User data daalein
try:
    cursor.execute("INSERT INTO users (phone, password, name) VALUES (?, ?, ?)",
                   ('9876543210', 'Password123!', 'Samir Shaw'))
    print("Sample user inserted.")
except sqlite3.IntegrityError:
    print("Sample user already exists.")


# 4. Sample Loan data daalein
# Note: Humein 17 columns ke liye values deni hongi
loans_to_insert = [
    ("LN-240915-A1B2C3", "2,50,000", "15 Sep 2024", "Agricultural Equipment Purchase", "pending", "State Bank of India", "PM-KISAN Agriculture Equipment Scheme", None, None, 1, None, None, 'uploaded', None, None, None, None),
    ("LN-241001-D4E5F6", "3,00,000", "01 Oct 2024", "Dairy Farming Equipment", "pending", "Punjab National Bank", "National Livestock Mission", None, None, 1, None, None, 'uploaded', None, None, None, None),
    ("LN-230512-G7H8I9", "1,50,000", "12 May 2023", "Dairy Farming Equipment", "approved", "Punjab National Bank", "National Livestock Mission", "Pune, Maharashtra", "All documents verified successfully.", 0, "photo_1.jpg,video_1.mp4", "Yes", "approved", "15 Jun 2023, 2:30 PM", "15 Jun 2023, 2:35 PM", "16 Jun 2023, 10:00 AM", "16 Jun 2023, 11:00 AM")
]


for loan in loans_to_insert:
    try:
        cursor.execute("INSERT INTO loans (id, amount, disbursalDate, purpose, status, bankName, scheme, location, officerRemarks, requiresVerification, uploadedProofs, ai_validation, verificationStep, uploadedAt, aiValidatedAt, officerReviewedAt, finalizedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", loan)
    except sqlite3.IntegrityError:
        pass

print(f"{len(loans_to_insert)} sample loans processed.")

connection.commit()
connection.close()

print("Database initialized successfully.")