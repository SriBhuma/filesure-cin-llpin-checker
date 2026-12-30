
import sqlite3
import pandas as pd

CSV_FILE = "data/tamil_nadu_companies.csv"
DB_FILE = "data/filesure.db"

print("Reading Tamil Nadu records...")

df = pd.read_csv(CSV_FILE, dtype=str).fillna("")

print("Total records:", len(df))

# Separate CIN and LLPIN records
llp_mask = df["CIN"].str.match(r"^[A-Z]{3}-\d{4}$", na=False)

llp_df = df[llp_mask].copy()
company_df = df[~llp_mask].copy()

# Rename CIN column to LLPIN in LLP records
llp_df = llp_df.rename(columns={"CIN": "LLPIN"})

print("Company records:", len(company_df))
print("LLP records:", len(llp_df))

print("\nConnecting to SQLite database...")

connection = sqlite3.connect(DB_FILE)

# Import company records
company_df.to_sql(
    "companies",
    connection,
    if_exists="replace",
    index=False
)

# Import LLP records
llp_df.to_sql(
    "llps",
    connection,
    if_exists="replace",
    index=False
)

print("\nCreating search indexes...")

connection.execute(
    "CREATE INDEX idx_company_cin ON companies(CIN)"
)

connection.execute(
    "CREATE INDEX idx_llp_llpin ON llps(LLPIN)"
)

connection.commit()
connection.close()

print("\nSUCCESS! Database updated.")
print("Database file:", DB_FILE)
print("Companies stored:", len(company_df))
print("LLPs stored:", len(llp_df))
