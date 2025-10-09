import sqlite3

def check_data():
    print("--- Database ko check kar rahe hain ---")
    try:
        conn = sqlite3.connect('database.db')
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()

        print("\nLoans Table:")
        loans = cursor.execute('SELECT id, purpose, requiresVerification FROM loans').fetchall()
        
        if not loans:
            print("Loans table khaali hai.")
        else:
            for loan in loans:
                # requiresVerification 1 (True) ya 0 (False) hoga
                status = "Pending" if loan['requiresVerification'] == 1 else "History"
                print(f"  ID: {loan['id']}, Purpose: {loan['purpose']}, Status: {status}")

        conn.close()
        print("\n--- Check complete ---")

    except Exception as e:
        print(f"Error aaya: {e}")

if __name__ == '__main__':
    check_data()