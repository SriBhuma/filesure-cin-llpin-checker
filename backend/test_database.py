
import sqlite3

DB_FILE = "data/filesure.db"

connection = sqlite3.connect(DB_FILE)
connection.row_factory = sqlite3.Row

cin = "U14107TN2006PLC058816"

cursor = connection.cursor()

cursor.execute(
    "SELECT * FROM companies WHERE CIN = ?",
    (cin,)
)

company = cursor.fetchone()

if company:
    print("\nCompany Found!")
    for column in company.keys():
        print(f"{column}: {company[column]}")
else:
    print("\nCompany not found.")

connection.close()
