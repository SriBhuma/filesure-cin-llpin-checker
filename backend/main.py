
import sqlite3
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="FileSure CIN & LLPIN Checker API")

# Allow React frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_FILE = "data/filesure.db"


@app.get("/")
def home():
    return {
        "message": "Welcome to FileSure CIN & LLPIN Checker API",
        "status": "Running"
    }


# Search company using CIN
@app.get("/api/search")
def search_company(cin: str = Query(..., min_length=21, max_length=21)):

    connection = sqlite3.connect(DB_FILE)
    connection.row_factory = sqlite3.Row

    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM companies WHERE CIN = ?",
        (cin.strip().upper(),)
    )

    company = cursor.fetchone()
    connection.close()

    if company:
        return {
            "found": True,
            "company": dict(company)
        }

    return {
        "found": False,
        "message": "Company not found in our database"
    }


# Search LLP using LLPIN
@app.get("/api/search-llp")
def search_llp(llpin: str = Query(..., min_length=8, max_length=8)):

    connection = sqlite3.connect(DB_FILE)
    connection.row_factory = sqlite3.Row

    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM llps WHERE LLPIN = ?",
        (llpin.strip().upper(),)
    )

    llp = cursor.fetchone()
    connection.close()

    if llp:
        return {
            "found": True,
            "llp": dict(llp)
        }

    return {
        "found": False,
        "message": "LLP not found in our database"
    }
