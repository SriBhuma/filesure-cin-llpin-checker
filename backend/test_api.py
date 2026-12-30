
import os
import csv
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("DATA_GOV_API_KEY")

API_URL = "https://www.data.gov.in/backend/dataapi/v1/resource/4dbe5667-7b6b-41d7-82af-211562424d9a"

if not API_KEY:
    print("Error: API key not found in .env")
    exit()

params = {
    "format": "json",
    "api-key": API_KEY,
    "filters[CompanyStateCode]": "tamil nadu",
    "limit": 255212,
    "offset": 0
}

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
}

print("Connecting to data.gov.in...")
print("Downloading Tamil Nadu company records...")

try:
    response = requests.get(
        API_URL,
        params=params,
        headers=headers,
        timeout=300
    )

    response.raise_for_status()

    data = response.json()
    records = data.get("records", [])

    print("\nRecords received:", len(records))

    if not records:
        print("No records found.")
        exit()

    # Create data folder
    os.makedirs("data", exist_ok=True)

    # Save records to CSV
    csv_file = "data/tamil_nadu_companies.csv"

    fieldnames = list(records[0].keys())

    with open(csv_file, "w", newline="", encoding="utf-8-sig") as file:
        writer = csv.DictWriter(file, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(records)

    print("\nSUCCESS! All records saved.")
    print("Total companies saved:", len(records))
    print("CSV file:", csv_file)
    print("File size:", round(os.path.getsize(csv_file) / (1024 * 1024), 2), "MB")

except requests.exceptions.RequestException as error:
    print("\nAPI Request Failed:", error)

except (ValueError, OSError, csv.Error) as error:
    print("\nError:", error)
