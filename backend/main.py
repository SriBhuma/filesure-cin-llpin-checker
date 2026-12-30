
import sqlite3
import os
import gzip
import shutil
from pathlib import Path

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="FileSure CIN & LLPIN Checker API")

# Database paths
BASE_DIR = Path(__file__).resolve().parent

DB_FILE = Path(
    os.getenv("DATABASE_PATH", str(BASE_DIR / "data" / "filesure.db"))
)

COMPRESSED_DB_FILE = BASE_DIR / "data" / "filesure.db.gz"


# Extract database automatically when backend starts
@app.on_event("startup")
def prepare_database():
    if not DB_FILE.exists():
        if not COMPRESSED_DB_FILE.exists():
            raise FileNotFoundError("Database file not found!")

        DB_FILE.parent.mkdir(parents=True, exist_ok=True)

        print("Extracting FileSure database...")

        with gzip.open(COMPRESSED_DB_FILE, "rb") as source:
            with open(DB_FILE, "wb") as destination:
                shutil.copyfileobj(source, destination)

        print("Database extracted successfully!")


# CORS configuration
allowed_origins = [
    "http://localhost:5173",
]

frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:
    allowed_origins.append(frontend_url.rstrip("/"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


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
