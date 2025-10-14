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
    ("LN-241201-T7U8V9", "50,000", "01 Dec 2024", "Beekeeping Business", "pending", "IDBI Bank", "National Beekeeping & Honey Mission", None, None, 1, None, None, 'uploaded', None, None, None, None),
    ("LN-230512-G7H8I9", "1,50,000", "12 May 2023", "Dairy Farming Equipment", "approved", "Punjab National Bank", "National Livestock Mission", "Pune, Maharashtra", "All documents verified successfully.", 0, "photo_1.jpg,video_1.mp4", "Yes", "approved", "15 Jun 2023, 2:30 PM", "15 Jun 2023, 2:35 PM", "16 Jun 2023, 10:00 AM", "16 Jun 2023, 11:00 AM"),
    # New loan entries
    ("LN-230115-H4I5J6", "75,000", "15 Jan 2023", "Handicraft Business Expansion", "approved", "UCO Bank", "Pradhan Mantri Mudra Yojana (PMMY)", "Jaipur, Rajasthan", "All documents are verified and the business plan is solid.", 0, "photo_2.jpg", "Yes", "approved", "20 Feb 2023, 11:00 AM", "20 Feb 2023, 11:05 AM", "21 Feb 2023, 09:30 AM", "21 Feb 2023, 10:00 AM"),
    ("LN-221101-K7L8M9", "1,25,000", "01 Nov 2022", "Small Scale Garment Unit", "approved", "Canara Bank", "Stand-Up India", "Tiruppur, Tamil Nadu", "Funds utilized as per the submitted plan.", 0, "photo_3.jpg,video_2.mp4", "Yes", "approved", "10 Dec 2022, 03:00 PM", "10 Dec 2022, 03:05 PM", "11 Dec 2022, 11:00 AM", "11 Dec 2022, 11:30 AM"),
    ("LN-230320-N1O2P3", "90,000", "20 Mar 2023", "Food Stall Setup", "rejected", "Bank of Baroda", "Pradhan Mantri Mudra Yojana (PMMY)", "Mumbai, Maharashtra", "Mismatch in submitted proofs and actual asset purchase.", 0, "photo_4.jpg", "No", "rejected", "25 Apr 2023, 10:00 AM", "25 Apr 2023, 10:05 AM", "26 Apr 2023, 12:00 PM", "26 Apr 2023, 12:30 PM"),
    ("LN-220810-Q4R5S6", "2,00,000", "10 Aug 2022", "Organic Farming", "rejected", "HDFC Bank", "PM-KISAN Agriculture Equipment Scheme", "Indore, Madhya Pradesh", "Provided images were found to be stock photos from the internet.", 0, "photo_5.jpg", "No", "rejected", "15 Sep 2022, 01:00 PM", "15 Sep 2022, 01:05 PM", "16 Sep 2022, 02:00 PM", "16 Sep 2022, 02:15 PM"),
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