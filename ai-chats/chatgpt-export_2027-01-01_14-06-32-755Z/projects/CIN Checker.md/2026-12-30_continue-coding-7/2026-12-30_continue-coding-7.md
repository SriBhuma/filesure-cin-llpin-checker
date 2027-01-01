# Continue Coding
 (7)

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>yup lets continue</strong></p></td></tr></tbody></table>

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>lets continue from previous chat</strong></p></td></tr></tbody></table>

Absolutely! We'll continue from where we stopped. 😊

We're at **Step 1: Find a reliable LLP master-data source** for FileSure.

We'll keep the existing Tamil Nadu CIN database as it is, skip Maharashtra, and focus on adding genuine LLPIN database verification before GitHub and deployment.

I found a useful shortcut: the MCA company master-data source may already contain LLP records alongside company records. The MCA's official master-data service supports searching by LLPIN, and its data framework identifies a separate LLP Master Dataset as well. [मास्टर डेटा सेवाएँ](https://www.mca.gov.in/content/mca/global/hi/mca/master-data/MDS.html), [Data_Framework_Datasets for upload.xlsx](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=5)

So before downloading another dataset, let's check whether our existing Tamil Nadu CSV already contains LLP records. That could save us a lot of work.

### Step 1 — Check the existing database

Open your VS Code terminal and run:

```bash
cd ~/Desktop/filesure-cin-checker/backend
```

Then run this command:

```bash
python -c "import pandas as pd; df=pd.read_csv('data/tamil_nadu_companies.csv',usecols=['CIN']); llp=df[df['CIN'].astype(str).str.match(r'^[A-Z]{3}-\d{4}$',na=False)]; print('Total LLP records:',len(llp)); print('\nSample LLPINs:'); print(llp.head(10).to_string(index=False))"
```

This checks whether our existing 255,212 records contain LLP Identification Numbers.

**Send me the terminal output.** Based on that, we'll decide whether to reuse the existing data or obtain a separate LLP dataset. One step at a time!

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python -c &quot;import pandas as pd; df=pd.read_csv(&#39;data/tamil_nadu_companies.csv&#39;,usecols=[&#39;CIN&#39;]); llp=df[df[&#39;CIN&#39;].astype(str).str.match(r&#39;^[A-Z]{3}-\d{4}$&#39;,na=False)]; print(&#39;Total LLP records:&#39;,len(llp)); print(&#39;\nSample LLPINs:&#39;); print(llp.head(10).to_string(index=False))&quot;<br>Total LLP records: 23092</strong></p>&#10;<p style="margin:0 0 8px"><strong>Sample LLPINs:<br>     CIN<br>ACO-0771<br>ACO-0945<br>ACO-1042<br>ACO-1082<br>ACO-1269<br>ACO-1272<br>ACO-1477<br>ACO-1645<br>ACO-1847<br>ACO-2083<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

OMGG! That's great news! 🎉 We already have **23,092 LLP records** in our existing Tamil Nadu dataset.

That means we don't need to download another dataset right now. We can reuse the existing CSV and extend our SQLite database to support LLPIN searches.

### Step 1 completed

**Existing Tamil Nadu dataset** | <badge color="success">Available</badge>

**23,092**
LLP Identification Number records found.

---

**Sample LLPIN:** `ACO-0771`

### Step 2 — Inspect the LLP records

Before modifying the database, let's check whether the CSV contains useful LLP details such as name, registration date, and status.

Run this command in the same backend terminal:

```bash
python -c "import pandas as pd; df=pd.read_csv('data/tamil_nadu_companies.csv'); llp=df[df['CIN'].astype(str).str.match(r'^[A-Z]{3}-\d{4}$',na=False)]; print('LLP columns:'); print(df.columns.tolist()); print('\nFirst 5 LLP records:'); print(llp.head().to_string(index=False))"
```

Send me the output. Then we'll design the LLP database without disturbing your existing CIN verification.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python -c &quot;import pandas as pd; df=pd.read_csv(&#39;data/tamil_nadu_companies.csv&#39;); llp=df[df[&#39;CIN&#39;].astype(str).str.match(r&#39;^[A-Z]{3}-\d{4}$&#39;,na=False)]; print(&#39;LLP columns:&#39;); print(df.columns.tolist); print(&#39;\nFirst 5 LLP records:&#39;); print(llp.head.to_string(index=False))&quot;<br>LLP columns:<br>[&#39;CIN&#39;, &#39;CompanyName&#39;, &#39;CompanyROCcode&#39;, &#39;CompanyCategory&#39;, &#39;CompanySubCategory&#39;, &#39;CompanyClass&#39;, &#39;AuthorizedCapital&#39;, &#39;PaidupCapital&#39;, &#39;CompanyRegistrationdate_date&#39;, &#39;Registered_Office_Address&#39;, &#39;Listingstatus&#39;, &#39;CompanyStatus&#39;, &#39;CompanyStateCode&#39;, &#39;CompanyIndian/Foreign Company&#39;, &#39;nic_code&#39;, &#39;CompanyIndustrialClassification&#39;]</strong></p>&#10;<p style="margin:0 0 8px"><strong>First 5 LLP records:<br>     CIN                      CompanyName CompanyROCcode CompanyCategory CompanySubCategory CompanyClass  AuthorizedCapital  PaidupCapital CompanyRegistrationdate_date                                                                        Registered_Office_Address Listingstatus                 CompanyStatus CompanyStateCode CompanyIndian/Foreign Company  nic_code   CompanyIndustrialClassification<br>ACO-0771 SKSSLM VANIGAKANAKU SERVICES LLP ROC Coimbatore             NaN                NaN          NaN                NaN            NaN                   2025-05-04                            2/201-b, 11th Cross,Sivaya Nagar,,Salem,Salem,Tamil Nadu,India-636016           NaN                        Active       tamil nadu                           NaN       NaN                 Business Services<br>ACO-0945             ETAL ENTERPRISES LLP    ROC Chennai             NaN                NaN          NaN                NaN            NaN                   2025-05-05                         A-7, PHASE III,,Chennai City Corporation,Chennai,Tamil Nadu,India-600032           NaN                        Active       tamil nadu                           NaN       NaN                      Construction<br>ACO-1042             SHIPNSKY EXPORTS LLP ROC Coimbatore             NaN                NaN          NaN                NaN            NaN                   2025-05-05            16, Sri Sai Illam,V Lakshmi nagar,Coimbatore North,Coimbatore,Tamil Nadu,India-641025           NaN Under process of striking off       tamil nadu                           NaN       NaN                           Trading<br>ACO-1082             PARABLE PICTURES LLP    ROC Chennai             NaN                NaN          NaN                NaN            NaN                   2025-05-05                 No.62/20,Bunder Street,Tondiarpet Fort St George,Chennai,Tamil Nadu,India-600001           NaN                        Active       tamil nadu                           NaN       NaN                 Business Services<br>ACO-1269         SRI NIVESHA VENTURES LLP    ROC Chennai             NaN                NaN          NaN                NaN            NaN                   2025-05-05 D3 -302, Purva Windermere,Bhavani Amman Koil Street,Tambaram,Kanchipuram,Tamil Nadu,India-600100           NaN                        Active       tamil nadu                           NaN       NaN Agriculture and Allied Activities<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

Perfecttt! 🎉 We have everything needed to start LLPIN verification.

Our existing CSV contains:
- LLPIN
- LLP name
- Registrar of Companies (ROC)
- Registration date
- Registered office address
- Company status
- Industrial classification

For example, `ACO-0771` belongs to **SKSSLM VANIGAKANAKU SERVICES LLP**, registered in Salem.

### Step 2 completed

We'll reuse the existing data and create a separate `llps` table in SQLite. This keeps CIN and LLPIN records organised independently.

### Step 3 — Inspect the existing database structure

Before changing anything, let's inspect your current database.

Run:

```bash
python test_database.py
```

Send me the output.

We'll then update the database import script carefully, preserving all 255,212 existing CIN records.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>(.venv) sribhumas@SriBhumas-MacBook-Air backend % python test_database.py</strong></p>&#10;<p style="margin:0 0 8px"><strong>Company Found!<br>CIN: U14107TN2006PLC058816<br>CompanyName: SRI SUBRAMANYA MINES &amp; MINERALS LIMITED<br>CompanyROCcode: ROC Chennai<br>CompanyCategory: Company limited by shares<br>CompanySubCategory: Non-government company<br>CompanyClass: Public<br>AuthorizedCapital: 2500000.00<br>PaidupCapital: 1990000.00<br>CompanyRegistrationdate_date: 2006-02-10<br>Registered_Office_Address: DALMIAPURAM,THIRUCHIRAPALLI DT,Tiruchirappalli,Tamil Nadu,621651-India<br>Listingstatus: Unlisted<br>CompanyStatus: Active<br>CompanyStateCode: tamil nadu<br>CompanyIndian/Foreign Company: India<br>nic_code:<br>CompanyIndustrialClassification: Mining and Quarrying<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

Excellent! CIN database is working perfectly. We won't disturb it.

Now we'll add a separate LLP table to the same SQLite database.

### Step 3 — Show me your current database import script

In VS Code, open:

`backend/import_database.py`

**Copy the entire code from that file and paste it here.**

I'll modify it to:
1. Import the 23,092 LLP records.
2. Create a separate `llps` table.
3. Preserve the existing `companies` table.
4. Add an index for faster LLPIN searches.

We'll use your existing database rather than creating another one. 😊

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>import sqlite3<br>import pandas as pd</strong></p>&#10;<p style="margin:0 0 8px"><strong>CSV_FILE = &quot;data/tamil_nadu_companies.csv&quot;<br>DB_FILE = &quot;data/filesure.db&quot;</strong></p>&#10;<p style="margin:0 0 8px"><strong>print(&quot;Reading Tamil Nadu company records...&quot;)</strong></p>&#10;<p style="margin:0 0 8px"><strong>df = pd.read_csv(CSV_FILE, dtype=str).fillna(&quot;&quot;)</strong></p>&#10;<p style="margin:0 0 8px"><strong>print(&quot;Total records:&quot;, len(df))</strong></p>&#10;<p style="margin:0 0 8px"><strong>print(&quot;\nCreating SQLite database...&quot;)</strong></p>&#10;<p style="margin:0 0 8px"><strong>connection = sqlite3.connect(DB_FILE)</strong></p>&#10;<p style="margin:0 0 8px"><strong>df.to_sql(<br>    &quot;companies&quot;,<br>    connection,<br>    if_exists=&quot;replace&quot;,<br>    index=False<br>)</strong></p>&#10;<p style="margin:0 0 8px"><strong>print(&quot;Creating CIN search index...&quot;)</strong></p>&#10;<p style="margin:0 0 8px"><strong>connection.execute(<br>    &quot;CREATE INDEX idx_company_cin ON companies(CIN)&quot;<br>)</strong></p>&#10;<p style="margin:0 0 8px"><strong>connection.commit<br>connection.close</strong></p>&#10;<p style="margin:0 0 8px"><strong>print(&quot;\nSUCCESS! Database created.&quot;)<br>print(&quot;Database file:&quot;, DB_FILE)<br>print(&quot;Companies stored:&quot;, len(df))</strong></p></td></tr></tbody></table>

Perfect! I've checked your script. Currently, it replaces the entire `companies` table whenever you run it.

We'll improve it so that it creates **two separate tables**:

- `companies` – CIN records.
- `llps` – LLPIN records.

We'll also create separate indexes for faster searches.

### Step 4 — Replace `backend/import_database.py`

Open `backend/import_database.py`, remove the existing code, and paste this complete replacement:

```python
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
```

**Important:** This script rebuilds both tables from the original CSV whenever run. It preserves the original data but replaces the existing tables.

### Now run it

In your backend terminal:

```bash
python import_database.py
```

Send me the complete terminal output. Don't run anything else yet. 😊

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python import_database.py<br>Reading Tamil Nadu records...<br>Total records: 255212<br>Company records: 232120<br>LLP records: 23092</strong></p>&#10;<p style="margin:0 0 8px"><strong>Connecting to SQLite database...</strong></p>&#10;<p style="margin:0 0 8px"><strong>Creating search indexes...</strong></p>&#10;<p style="margin:0 0 8px"><strong>SUCCESS! Database updated.<br>Database file: data/filesure.db<br>Companies stored: 232120<br>LLPs stored: 23092<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

YAYYY! 🎉 Successfully imported both datasets!

**FileSure database**
<grid columns={2} gap={2}>
<grid-item>
**232,120**

Company records (CIN)

</grid-item>
<grid-item>
**23,092**

LLP records (LLPIN)

</grid-item>
</grid>

---

**Total records: 255,212**

<icon name="check-circle-filled" color="success"/>
Companies table created

<icon name="check-circle-filled" color="success"/>
LLPs table created

<icon name="check-circle-filled" color="success"/>
Search indexes created

### Next step — Test the LLP database

Let's confirm that we can retrieve an LLP record correctly.

Run this command:

```bash
python -c "import sqlite3; conn=sqlite3.connect('data/filesure.db'); conn.row_factory=sqlite3.Row; row=conn.execute('SELECT * FROM llps WHERE LLPIN=?',('ACO-0771',)).fetchone(); print('LLP Found!' if row else 'LLP Not Found!'); print(dict(row) if row else 'No record'); conn.close()"
```

Expected LLP: `ACO-0771` — SKSSLM VANIGAKANAKU SERVICES LLP.

Send me the output. Then we'll connect LLPIN verification to your FastAPI backend!

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python -c &quot;import sqlite3; conn=sqlite3.connect(&#39;data/filesure.db&#39;); conn.row_factory=sqlite3.Row; row=conn.execute(&#39;SELECT * FROM llps WHERE LLPIN=?&#39;,(&#39;ACO-0771&#39;,)).fetchone; print(&#39;LLP Found!&#39; if row else &#39;LLP Not Found!&#39;); print(dict(row) if row else &#39;No record&#39;); conn.close&quot;<br>LLP Found!<br>{&#39;LLPIN&#39;: &#39;ACO-0771&#39;, &#39;CompanyName&#39;: &#39;SKSSLM VANIGAKANAKU SERVICES LLP&#39;, &#39;CompanyROCcode&#39;: &#39;ROC Coimbatore&#39;, &#39;CompanyCategory&#39;: &#39;&#39;, &#39;CompanySubCategory&#39;: &#39;&#39;, &#39;CompanyClass&#39;: &#39;&#39;, &#39;AuthorizedCapital&#39;: &#39;&#39;, &#39;PaidupCapital&#39;: &#39;&#39;, &#39;CompanyRegistrationdate_date&#39;: &#39;2025-05-04&#39;, &#39;Registered_Office_Address&#39;: &#39;2/201-b, 11th Cross,Sivaya Nagar,,Salem,Salem,Tamil Nadu,India-636016&#39;, &#39;Listingstatus&#39;: &#39;&#39;, &#39;CompanyStatus&#39;: &#39;Active&#39;, &#39;CompanyStateCode&#39;: &#39;tamil nadu&#39;, &#39;CompanyIndian/Foreign Company&#39;: &#39;&#39;, &#39;nic_code&#39;: &#39;&#39;, &#39;CompanyIndustrialClassification&#39;: &#39;Business Services&#39;}<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

PERFECT!! 🎉 Our LLP database lookup is working!

We successfully retrieved the full record for `ACO-0771`, including its name, registration date, ROC, address and status.

Now we have both databases working independently:

- CIN → `companies` table
- LLPIN → `llps` table

Next, we'll connect LLPIN lookup to the FastAPI backend so the React frontend can display real LLP details.

### Step 5 — Update the backend API

Open this file in VS Code:

`backend/main.py`

Please **copy and paste the entire existing code here**.

I'll update it to support both endpoints:

| Endpoint | Purpose |
|---|---|
| `/api/search?cin=...` | Search company by CIN |
| `/api/search-llp?llpin=...` | Search LLP by LLPIN |

We'll preserve your existing CIN functionality and add LLP verification alongside it.

Don't change anything yet. 😊

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>import sqlite3<br>from fastapi import FastAPI, Query<br>from fastapi.middleware.cors import CORSMiddleware</strong></p>&#10;<p style="margin:0 0 8px"><strong>app = FastAPI(title=&quot;FileSure CIN Checker API&quot;)</strong></p>&#10;<h1>Allow React frontend to communicate with backend</h1>&#10;<p style="margin:0 0 8px"><strong>app.add_middleware(<br>    CORSMiddleware,<br>    allow_origins=[&quot;http://localhost:5173&quot;],<br>    allow_credentials=True,<br>    allow_methods=[&quot;<em>&quot;],<br>    allow_headers=[&quot;</em>&quot;],<br>)</strong></p>&#10;<p style="margin:0 0 8px"><strong>DB_FILE = &quot;data/filesure.db&quot;</strong></p>&#10;<p style="margin:0 0 8px"><strong>@app.get(&quot;/&quot;)<br>def home:<br>    return {<br>        &quot;message&quot;: &quot;Welcome to FileSure CIN Checker API&quot;,<br>        &quot;status&quot;: &quot;Running&quot;<br>    }</strong></p>&#10;<p style="margin:0 0 8px"><strong>@app.get(&quot;/api/search&quot;)<br>def search_company(cin: str = Query(..., min_length=21, max_length=21)):</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>connection = sqlite3.connect(DB_FILE)&#10;connection.row_factory = sqlite3.Row&#10;&#10;cursor = connection.cursor()&#10;&#10;cursor.execute(&#10;    &quot;SELECT * FROM companies WHERE CIN = ?&quot;,&#10;    (cin.upper(),)&#10;)&#10;&#10;company = cursor.fetchone()&#10;connection.close()&#10;&#10;if company:&#10;    return {&#10;        &quot;found&quot;: True,&#10;        &quot;company&quot;: dict(company)&#10;    }&#10;&#10;return {&#10;    &quot;found&quot;: False,&#10;    &quot;message&quot;: &quot;Company not found in our database&quot;&#10;}&#10;</code></pre></td></tr></tbody></table>

Great! Your existing backend is clean and simple. We'll preserve the CIN endpoint and add the LLPIN endpoint.

### Step 5 — Replace `backend/main.py`

Open `backend/main.py`, remove the existing code and paste this complete replacement:

```python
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
```

### Step 6 — Test the API

Save the file.

Your backend terminal should automatically reload. If it doesn't, restart it:

```bash
uvicorn main:app --reload
```

Then open this URL in your browser:

[Open FileSure API documentation](http://127.0.0.1:8000/docs)

You should see two search endpoints:

- `GET /api/search`
- `GET /api/search-llp`

**Test the LLP endpoint** using:

```text
ACO-0771
```

<badge color="success">Expected result</badge> `SKSSLM VANIGAKANAKU SERVICES LLP`

Tell me whether the endpoint works. Then we'll connect it to your React frontend!

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % uvicorn main:app --reload<br>INFO:     Will watch for changes in these directories: [&#39;/Users/sribhumas/Desktop/filesure-cin-checker/backend&#39;]<br>ERROR:    [Errno 48] Address already in use<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

No worries! 😊 This is actually a simple issue.

`Address already in use` means your backend is **already running on port 8000**. Most likely, the previous Uvicorn process is still active.

### Step 1 — Don't start another server

Go to your browser and open:

[FileSure API documentation](http://127.0.0.1:8000/docs)

Check whether you can see the new endpoint:

`GET /api/search-llp`

- If it appears, your backend has already reloaded successfully.
- If it doesn't appear, tell me what you see.

**Don't close or restart anything yet.** Let's check first.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>yes</strong></p></td></tr></tbody></table>

Yesss!! 🎉 Backend is running, and the new LLPIN endpoint is available.

### Step 6 — Test LLPIN verification

In the Swagger documentation (`http://127.0.0.1:8000/docs`):

1. Expand **GET `/api/search-llp`**.
2. Click **Try it out**.
3. Enter `ACO-0771` in the `llpin` field.
4. Click **Execute**.

Expected result:

```json
{
  "found": true,
  "llp": {
    "LLPIN": "ACO-0771",
    "CompanyName": "SKSSLM VANIGAKANAKU SERVICES LLP",
    "CompanyStatus": "Active"
  }
}
```

The actual response will contain additional company details.

**Tell me whether you get `"found": true`.** Then we'll connect LLPIN search to the React frontend. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>yup done</strong></p></td></tr></tbody></table>

Awesome!! 🎉 Both backend search APIs are now working:

- **CIN:** Searches the `companies` table.
- **LLPIN:** Searches the `llps` table.

Now let's connect LLPIN verification to the React frontend. This is where users will be able to select LLPIN, enter an identifier, and see the actual LLP details.

### Step 7 — Update the React frontend

Open:

`src/App.jsx`

Please copy and paste the **entire current code** here.

I'll modify it to:
1. Support CIN and LLPIN searches.
2. Call the correct backend API based on the selected identifier.
3. Display LLP name, LLPIN, registration date, ROC, registered address and status.
4. Preserve your existing design, CIN verification, copy button and status badges.

We'll update `App.css` only if the new LLP result needs additional styling.

Don't change anything yet. 😊

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>import { useState } from &#39;react&#39;<br>import { validateIdentifier } from &#39;./utils/identifierValidator&#39;<br>import &#39;./App.css&#39;</strong></p>&#10;<p style="margin:0 0 8px"><strong>function App {<br>  const [identifierType, setIdentifierType] = useState(&#39;CIN&#39;)<br>  const [identifier, setIdentifier] = useState(&#39;&#39;)<br>  const [result, setResult] = useState(null)<br>  const [loading, setLoading] = useState(false)<br>  const [copied, setCopied] = useState(false)</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const handleTypeChange = (type) =&gt; {<br>    setIdentifierType(type)<br>    setIdentifier(&#39;&#39;)<br>    setResult(null)<br>    setCopied(false)<br>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const handleVerify = async  =&gt; {<br>    const validation = validateIdentifier(identifier, identifierType)</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>setResult(null)&#10;setCopied(false)&#10;&#10;if (!validation.valid) {&#10;  setResult(validation)&#10;  return&#10;}&#10;&#10;if (identifierType === &#39;LLPIN&#39;) {&#10;  setResult({&#10;    ...validation,&#10;    databaseChecked: false&#10;  })&#10;  return&#10;}&#10;&#10;setLoading(true)&#10;&#10;try {&#10;  const response = await fetch(&#10;    `http://127.0.0.1:8000/api/search?cin=${encodeURIComponent(identifier.trim())}`&#10;  )&#10;&#10;  if (!response.ok) {&#10;    throw new Error(&#39;Unable to connect to the verification service.&#39;)&#10;  }&#10;&#10;  const data = await response.json()&#10;&#10;  setResult({&#10;    ...validation,&#10;    databaseChecked: true,&#10;    company: data.found ? data.company : null&#10;  })&#10;&#10;} catch (error) {&#10;  setResult({&#10;    ...validation,&#10;    databaseChecked: false,&#10;    lookupError: error.message&#10;  })&#10;} finally {&#10;  setLoading(false)&#10;}&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const getStatusClass = (status) =&gt; {<br>    const normalizedStatus = status?.trim.toLowerCase</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>if (normalizedStatus === &#39;active&#39;) {&#10;  return &#39;status-active&#39;&#10;}&#10;&#10;if (normalizedStatus === &#39;strike off&#39;) {&#10;  return &#39;status-inactive&#39;&#10;}&#10;&#10;return &#39;status-other&#39;&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const formatCurrency = (amount) =&gt; {<br>    if (amount === null || amount === undefined || amount === &#39;&#39;) {<br>      return &#39;Not Available&#39;<br>    }</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>const number = Number(amount)&#10;&#10;if (!Number.isFinite(number)) {&#10;  return &#39;Not Available&#39;&#10;}&#10;&#10;return number.toLocaleString(&#39;en-IN&#39;)&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  // Copy company CIN<br>  const handleCopyCIN = async (cin) =&gt; {<br>    try {<br>      await navigator.clipboard.writeText(cin)<br>      setCopied(true)</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>  setTimeout(() =&gt; {&#10;    setCopied(false)&#10;  }, 2000)&#10;} catch {&#10;  setCopied(false)&#10;  alert(&#39;Unable to copy CIN. Please copy it manually.&#39;)&#10;}&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  return (<br>    &lt;div className=&quot;app&quot;&gt;<br>      &lt;header className=&quot;navbar&quot;&gt;<br>        &lt;div className=&quot;brand&quot;&gt;<br>          &lt;span className=&quot;brand-icon&quot;&gt;F&lt;/span&gt;<br>          &lt;span&gt;FileSure&lt;/span&gt;<br>        &lt;/div&gt;<br>        &lt;span className=&quot;nav-label&quot;&gt;CIN &amp; LLPIN Checker&lt;/span&gt;<br>      &lt;/header&gt;</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>  &lt;main className=&quot;main-content&quot;&gt;&#10;    &lt;section className=&quot;hero-section&quot;&gt;&#10;      &lt;span className=&quot;eyebrow&quot;&gt;COMPANY VERIFICATION TOOL&lt;/span&gt;&#10;      &lt;h1&gt;&#10;        Verify your company&#39;s&#10;        &lt;span&gt; identity.&lt;/span&gt;&#10;      &lt;/h1&gt;&#10;      &lt;p&gt;&#10;        Check your Company Identification Number or&#10;        Limited Liability Partnership Identification Number.&#10;      &lt;/p&gt;&#10;    &lt;/section&gt;&#10;&#10;    &lt;section className=&quot;checker-card&quot;&gt;&#10;      &lt;h2&gt;Registration Number Checker&lt;/h2&gt;&#10;      &lt;p className=&quot;card-description&quot;&gt;&#10;        Select your identification type and enter the number below.&#10;      &lt;/p&gt;&#10;&#10;      &lt;div className=&quot;type-selector&quot;&gt;&#10;        &lt;button&#10;          className={identifierType === &#39;CIN&#39; ? &#39;type-button active&#39; : &#39;type-button&#39;}&#10;          onClick={() =&gt; handleTypeChange(&#39;CIN&#39;)}&#10;        &gt;&#10;          CIN&#10;        &lt;/button&gt;&#10;&#10;        &lt;button&#10;          className={identifierType === &#39;LLPIN&#39; ? &#39;type-button active&#39; : &#39;type-button&#39;}&#10;          onClick={() =&gt; handleTypeChange(&#39;LLPIN&#39;)}&#10;        &gt;&#10;          LLPIN&#10;        &lt;/button&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;label htmlFor=&quot;identifier&quot;&gt;&#10;        {identifierType} Number&#10;      &lt;/label&gt;&#10;&#10;      &lt;input&#10;        id=&quot;identifier&quot;&#10;        type=&quot;text&quot;&#10;        value={identifier}&#10;        onChange={(e) =&gt; {&#10;          setIdentifier(e.target.value.toUpperCase())&#10;          setResult(null)&#10;        }}&#10;        onKeyDown={(e) =&gt; {&#10;          if (e.key === &#39;Enter&#39; &amp;&amp; !loading) handleVerify()&#10;        }}&#10;        placeholder={&#10;          identifierType === &#39;CIN&#39;&#10;            ? &#39;Enter 21-character CIN&#39;&#10;            : &#39;Enter LLPIN&#39;&#10;        }&#10;        maxLength={identifierType === &#39;CIN&#39; ? 21 : 8}&#10;      /&gt;&#10;&#10;      &lt;div className=&quot;input-hint&quot;&gt;&#10;        {identifierType === &#39;CIN&#39;&#10;          ? &#39;Example: L12345TN2020PLC123456&#39;&#10;          : &#39;Example: ABC-1234&#39;}&#10;      &lt;/div&gt;&#10;&#10;      &lt;button&#10;        className=&quot;verify-button&quot;&#10;        onClick={handleVerify}&#10;        disabled={loading}&#10;      &gt;&#10;        {loading ? &#39;Searching...&#39; : &#39;Verify Number →&#39;}&#10;      &lt;/button&gt;&#10;&#10;      {loading &amp;&amp; (&#10;        &lt;div className=&quot;result&quot;&gt;&#10;          Searching company records. Please wait...&#10;        &lt;/div&gt;&#10;      )}&#10;&#10;      {result &amp;&amp; (&#10;        &lt;div className={result.valid ? &#39;result success&#39; : &#39;result error&#39;}&gt;&#10;&#10;          {!result.valid &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✕ Invalid Format&lt;/strong&gt;&#10;              &lt;p&gt;{result.error}&lt;/p&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {result.valid &amp;&amp; result.lookupError &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;⚠ Verification Service Error&lt;/strong&gt;&#10;              &lt;p&gt;{result.lookupError}&lt;/p&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {result.valid &amp;&amp; result.company &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✓ Company Found&lt;/strong&gt;&#10;&#10;              &lt;div className=&quot;result-details&quot;&gt;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Company Name:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CompanyName}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;CIN:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CIN}&#10;&#10;                  &lt;button&#10;                    type=&quot;button&quot;&#10;                    className=&quot;copy-button&quot;&#10;                    onClick={() =&gt; handleCopyCIN(result.company.CIN)}&#10;                  &gt;&#10;                    {copied ? &#39;✓ Copied!&#39; : &#39;Copy CIN&#39;}&#10;                  &lt;/button&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p className=&quot;status-row&quot;&gt;&#10;                  &lt;strong&gt;Company Status:&lt;/strong&gt;&#10;                  &lt;span className={`status-badge ${getStatusClass(result.company.CompanyStatus)}`}&gt;&#10;                    {result.company.CompanyStatus}&#10;                  &lt;/span&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Company Class:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CompanyClass}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Category:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CompanyCategory}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;ROC:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CompanyROCcode}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registration Date:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CompanyRegistrationdate_date}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Authorized Capital:&lt;/strong&gt;&#10;                  {&#39; &#39;}₹{formatCurrency(result.company.AuthorizedCapital)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Paid-up Capital:&lt;/strong&gt;&#10;                  {&#39; &#39;}₹{formatCurrency(result.company.PaidupCapital)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Listing Status:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.Listingstatus}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registered Address:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.Registered_Office_Address}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Industry:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CompanyIndustrialClassification}&#10;                &lt;/p&gt;&#10;              &lt;/div&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {result.valid &amp;&amp; result.databaseChecked &amp;&amp; !result.company &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;⚠ Company Not Found&lt;/strong&gt;&#10;              &lt;p&gt;&#10;                This CIN has a valid format, but no matching company&#10;                was found in our Tamil Nadu database.&#10;              &lt;/p&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {result.valid &amp;&amp; identifierType === &#39;LLPIN&#39; &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✓ Valid Format&lt;/strong&gt;&#10;              &lt;div className=&quot;result-details&quot;&gt;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Number:&lt;/strong&gt; {result.identifier}&#10;                &lt;/p&gt;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Entity Type:&lt;/strong&gt; {result.entityType}&#10;                &lt;/p&gt;&#10;                &lt;p&gt;&#10;                  The LLPIN format is valid. Actual registration&#10;                  details have not yet been checked.&#10;                &lt;/p&gt;&#10;              &lt;/div&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;        &lt;/div&gt;&#10;      )}&#10;&#10;      &lt;p className=&quot;disclaimer&quot;&gt;&#10;        CIN verification currently searches our available Tamil Nadu&#10;        company records. The results reflect the dataset and may not&#10;        represent the latest live Ministry of Corporate Affairs status.&#10;        LLPIN format validation is available separately.&#10;      &lt;/p&gt;&#10;    &lt;/section&gt;&#10;&#10;    &lt;section className=&quot;features&quot;&gt;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;01&lt;/span&gt;&#10;        &lt;h3&gt;CIN Validation&lt;/h3&gt;&#10;        &lt;p&gt;Check the 21-character Company Identification Number format.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;02&lt;/span&gt;&#10;        &lt;h3&gt;LLPIN Validation&lt;/h3&gt;&#10;        &lt;p&gt;Check Limited Liability Partnership identification formats.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;03&lt;/span&gt;&#10;        &lt;h3&gt;Detailed Results&lt;/h3&gt;&#10;        &lt;p&gt;View actual company registration details and status.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;    &lt;/section&gt;&#10;  &lt;/main&gt;&#10;&#10;  &lt;footer&gt;&#10;    &lt;p&gt;© 2026 FileSure. Company Identification Checker.&lt;/p&gt;&#10;  &lt;/footer&gt;&#10;&lt;/div&gt;&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  )<br>}</strong></p>&#10;<p style="margin:0 0 8px"><strong>export default App</strong></p>&#10;<p style="margin:0 0 8px"><strong>code of app.jsx</strong></p></td></tr></tbody></table>

Perfect! I've got your complete `App.jsx`. We'll now enable actual LLPIN database verification while keeping your existing CIN functionality and design intact.

### Step 7 — Replace `src/App.jsx`

Replace the entire file with this code:

```jsx
import { useState } from 'react'
import { validateIdentifier } from './utils/identifierValidator'
import './App.css'

function App() {
  const [identifierType, setIdentifierType] = useState('CIN')
  const [identifier, setIdentifier] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleTypeChange = (type) => {
    setIdentifierType(type)
    setIdentifier('')
    setResult(null)
    setCopied(false)
  }

  const handleVerify = async () => {
    const validation = validateIdentifier(identifier, identifierType)

    setResult(null)
    setCopied(false)

    if (!validation.valid) {
      setResult(validation)
      return
    }

    setLoading(true)

    try {
      const endpoint = identifierType === 'CIN'
        ? `http://127.0.0.1:8000/api/search?cin=${encodeURIComponent(identifier.trim())}`
        : `http://127.0.0.1:8000/api/search-llp?llpin=${encodeURIComponent(identifier.trim())}`

      const response = await fetch(endpoint)

      if (!response.ok) {
        throw new Error('Unable to connect to the verification service.')
      }

      const data = await response.json()

      setResult({
        ...validation,
        databaseChecked: true,
        company: identifierType === 'CIN' && data.found ? data.company : null,
        llp: identifierType === 'LLPIN' && data.found ? data.llp : null
      })

    } catch (error) {
      setResult({
        ...validation,
        databaseChecked: false,
        lookupError: error.message
      })
    } finally {
      setLoading(false)
    }
  }

  const getStatusClass = (status) => {
    const normalizedStatus = status?.trim().toLowerCase()

    if (normalizedStatus === 'active') {
      return 'status-active'
    }

    if (normalizedStatus === 'strike off') {
      return 'status-inactive'
    }

    return 'status-other'
  }

  const formatCurrency = (amount) => {
    if (amount === null || amount === undefined || amount === '') {
      return 'Not Available'
    }

    const number = Number(amount)

    if (!Number.isFinite(number)) {
      return 'Not Available'
    }

    return number.toLocaleString('en-IN')
  }

  const displayValue = (value) => {
    return value === null || value === undefined || value === ''
      ? 'Not Available'
      : value
  }

  const handleCopyIdentifier = async (value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setCopied(false)
      alert('Unable to copy. Please copy the number manually.')
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>FileSure</span>
        </div>
        <span className="nav-label">CIN & LLPIN Checker</span>
      </header>

      <main className="main-content">
        <section className="hero-section">
          <span className="eyebrow">COMPANY VERIFICATION TOOL</span>
          <h1>
            Verify your company's
            <span> identity.</span>
          </h1>
          <p>
            Check your Company Identification Number or
            Limited Liability Partnership Identification Number.
          </p>
        </section>

        <section className="checker-card">
          <h2>Registration Number Checker</h2>
          <p className="card-description">
            Select your identification type and enter the number below.
          </p>

          <div className="type-selector">
            <button
              className={identifierType === 'CIN' ? 'type-button active' : 'type-button'}
              onClick={() => handleTypeChange('CIN')}
            >
              CIN
            </button>

            <button
              className={identifierType === 'LLPIN' ? 'type-button active' : 'type-button'}
              onClick={() => handleTypeChange('LLPIN')}
            >
              LLPIN
            </button>
          </div>

          <label htmlFor="identifier">
            {identifierType} Number
          </label>

          <input
            id="identifier"
            type="text"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value.toUpperCase())
              setResult(null)
              setCopied(false)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !loading) handleVerify()
            }}
            placeholder={
              identifierType === 'CIN'
                ? 'Enter 21-character CIN'
                : 'Enter LLPIN'
            }
            maxLength={identifierType === 'CIN' ? 21 : 8}
          />

          <div className="input-hint">
            {identifierType === 'CIN'
              ? 'Example: L12345TN2020PLC123456'
              : 'Example: ACO-0771'}
          </div>

          <button
            className="verify-button"
            onClick={handleVerify}
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Verify Number →'}
          </button>

          {loading && (
            <div className="result">
              Searching registration records. Please wait...
            </div>
          )}

          {result && (
            <div className={result.valid ? 'result success' : 'result error'}>

              {!result.valid && (
                <>
                  <strong>✕ Invalid Format</strong>
                  <p>{result.error}</p>
                </>
              )}

              {result.valid && result.lookupError && (
                <>
                  <strong>⚠ Verification Service Error</strong>
                  <p>{result.lookupError}</p>
                </>
              )}

              {/* CIN RESULTS */}
              {result.valid && result.company && (
                <>
                  <strong>✓ Company Found</strong>

                  <div className="result-details">
                    <p>
                      <strong>Company Name:</strong>
                      {' '}{result.company.CompanyName}
                    </p>

                    <p>
                      <strong>CIN:</strong>
                      {' '}{result.company.CIN}

                      <button
                        type="button"
                        className="copy-button"
                        onClick={() => handleCopyIdentifier(result.company.CIN)}
                      >
                        {copied ? '✓ Copied!' : 'Copy CIN'}
                      </button>
                    </p>

                    <p className="status-row">
                      <strong>Company Status:</strong>
                      <span className={`status-badge ${getStatusClass(result.company.CompanyStatus)}`}>
                        {displayValue(result.company.CompanyStatus)}
                      </span>
                    </p>

                    <p>
                      <strong>Company Class:</strong>
                      {' '}{displayValue(result.company.CompanyClass)}
                    </p>

                    <p>
                      <strong>Category:</strong>
                      {' '}{displayValue(result.company.CompanyCategory)}
                    </p>

                    <p>
                      <strong>ROC:</strong>
                      {' '}{displayValue(result.company.CompanyROCcode)}
                    </p>

                    <p>
                      <strong>Registration Date:</strong>
                      {' '}{displayValue(result.company.CompanyRegistrationdate_date)}
                    </p>

                    <p>
                      <strong>Authorized Capital:</strong>
                      {' '}₹{formatCurrency(result.company.AuthorizedCapital)}
                    </p>

                    <p>
                      <strong>Paid-up Capital:</strong>
                      {' '}₹{formatCurrency(result.company.PaidupCapital)}
                    </p>

                    <p>
                      <strong>Listing Status:</strong>
                      {' '}{displayValue(result.company.Listingstatus)}
                    </p>

                    <p>
                      <strong>Registered Address:</strong>
                      {' '}{displayValue(result.company.Registered_Office_Address)}
                    </p>

                    <p>
                      <strong>Industry:</strong>
                      {' '}{displayValue(result.company.CompanyIndustrialClassification)}
                    </p>
                  </div>
                </>
              )}

              {/* LLP RESULTS */}
              {result.valid && result.llp && (
                <>
                  <strong>✓ LLP Found</strong>

                  <div className="result-details">
                    <p>
                      <strong>LLP Name:</strong>
                      {' '}{result.llp.CompanyName}
                    </p>

                    <p>
                      <strong>LLPIN:</strong>
                      {' '}{result.llp.LLPIN}

                      <button
                        type="button"
                        className="copy-button"
                        onClick={() => handleCopyIdentifier(result.llp.LLPIN)}
                      >
                        {copied ? '✓ Copied!' : 'Copy LLPIN'}
                      </button>
                    </p>

                    <p className="status-row">
                      <strong>LLP Status:</strong>
                      <span className={`status-badge ${getStatusClass(result.llp.CompanyStatus)}`}>
                        {displayValue(result.llp.CompanyStatus)}
                      </span>
                    </p>

                    <p>
                      <strong>ROC:</strong>
                      {' '}{displayValue(result.llp.CompanyROCcode)}
                    </p>

                    <p>
                      <strong>Registration Date:</strong>
                      {' '}{displayValue(result.llp.CompanyRegistrationdate_date)}
                    </p>

                    <p>
                      <strong>Registered Address:</strong>
                      {' '}{displayValue(result.llp.Registered_Office_Address)}
                    </p>

                    <p>
                      <strong>Industry:</strong>
                      {' '}{displayValue(result.llp.CompanyIndustrialClassification)}
                    </p>

                    <p>
                      <strong>State:</strong>
                      {' '}{displayValue(result.llp.CompanyStateCode)}
                    </p>
                  </div>
                </>
              )}

              {/* NOT FOUND */}
              {result.valid &&
                result.databaseChecked &&
                identifierType === 'CIN' &&
                !result.company && (
                  <>
                    <strong>⚠ Company Not Found</strong>
                    <p>
                      This CIN has a valid format, but no matching company
                      was found in our Tamil Nadu database.
                    </p>
                  </>
                )}

              {result.valid &&
                result.databaseChecked &&
                identifierType === 'LLPIN' &&
                !result.llp && (
                  <>
                    <strong>⚠ LLP Not Found</strong>
                    <p>
                      This LLPIN has a valid format, but no matching LLP
                      was found in our Tamil Nadu database.
                    </p>
                  </>
                )}

            </div>
          )}

          <p className="disclaimer">
            CIN and LLPIN verification searches our available Tamil Nadu
            registration records. Results reflect the published dataset
            and may not represent the latest live Ministry of Corporate
            Affairs status.
          </p>
        </section>

        <section className="features">
          <div className="feature">
            <span>01</span>
            <h3>CIN Verification</h3>
            <p>Check company identification numbers against our database.</p>
          </div>

          <div className="feature">
            <span>02</span>
            <h3>LLPIN Verification</h3>
            <p>Search actual Limited Liability Partnership registration records.</p>
          </div>

          <div className="feature">
            <span>03</span>
            <h3>Detailed Results</h3>
            <p>View registration details, registered address and status.</p>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 FileSure. Company Identification Checker.</p>
      </footer>
    </div>
  )
}

export default App
```

### Step 8 — Test it!

1. Save `App.jsx` using **Command + S**.
2. Keep your backend running.
3. Open `http://localhost:5173/`.
4. Select **LLPIN**.
5. Enter `ACO-0771`.
6. Click **Verify Number**.

<badge color="success">Expected result</badge>

You should see:

- LLP Name: SKSSLM VANIGAKANAKU SERVICES LLP
- LLPIN: ACO-0771
- Status: Active
- ROC: ROC Coimbatore
- Registration date: 2025-05-04
- Registered address: Salem, Tamil Nadu

**Test this and send me a screenshot or tell me what appears.** We'll fix anything needed before moving to GitHub and deployment. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>yup done</strong></p></td></tr></tbody></table>

LETS GOOOO! 🎉 FileSure now supports actual database searches for **both CIN and LLPIN**!

### Current project progress

**CIN verification** | <badge color="success">Working</badge>

**LLPIN verification** | <badge color="success">Working</badge>

**SQLite database** | <badge color="success">Working</badge>

**React + FastAPI integration** | <badge color="success">Working</badge>

---

**255,212 Tamil Nadu records**
- 232,120 company records
- 23,092 LLP records

### What's next?

Before GitHub and deployment, let's do a small final testing round.

**Step 9 — Test three cases:**

1. CIN: `U14107TN2006PLC058816` — should find the company.
2. LLPIN: `ACO-0771` — should find the LLP.
3. LLPIN: `ZZZ-9999` — should show LLP not found (if its format passes validation).

Try these three cases on the frontend.

Once confirmed, we'll move to **GitHub: `.gitignore`, repository creation and pushing the project**. We'll make sure your API key and database files aren't accidentally uploaded. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>ok done</strong></p></td></tr></tbody></table>

Amazing! 🎉 FileSure's core functionality is now complete.

Let's move to **GitHub**. Before uploading, we need to protect your API key, database, downloaded CSV and virtual environment.

### Step 10 — Check your Git configuration

Open a new VS Code terminal and run:

```bash
cd ~/Desktop/filesure-cin-checker
```

Then:

```bash
git status
```

And:

```bash
ls -la .gitignore
```

Send me both outputs.

We'll check whether Git is already initialized and whether a `.gitignore` file exists. Then I'll give you the exact configuration to safely prepare FileSure for GitHub. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air filesure-cin-checker % git status<br>fatal: not a git repository (or any of the parent directories): .git<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

That's completely fine! It means Git hasn't been initialized in your FileSure project yet. We'll set it up now. 😊

### Step 10 — Initialize Git

You're already inside the correct folder:

`filesure-cin-checker`

Run this command:

```bash
git init
```

You should see something similar to:

```text
Initialized empty Git repository ...
```

Then run:

```bash
git status
```

Send me the output.

**Don't push anything to GitHub yet.** First, we'll create a proper `.gitignore` to protect your API key, database, CSV file and Python virtual environment.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air filesure-cin-checker % git status<br>On branch main</strong></p>&#10;<p style="margin:0 0 8px"><strong>No commits yet</strong></p>&#10;<p style="margin:0 0 8px"><strong>Untracked files:<br>  (use &quot;git add &lt;file&gt;...&quot; to include in what will be committed)<br>        .gitignore<br>        README.md<br>        backend/<br>        eslint.config.js<br>        index.html<br>        package-lock.json<br>        package.json<br>        public/<br>        src/<br>        vite.config.js</strong></p>&#10;<p style="margin:0 0 8px"><strong>nothing added to commit but untracked files present (use &quot;git add&quot; to track)<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

Perfect! Git is now initialized successfully, and your project is on the `main` branch. 🎉

I can also see that you already have a `.gitignore` file. Before uploading anything, let's check its contents to make sure sensitive files are protected.

### Step 11 — Check `.gitignore`

Run this command:

```bash
cat .gitignore
```

Paste the output here.

We'll make sure it excludes:
- `.env` (your data.gov.in API key)
- `.venv/` (Python virtual environment)
- `__pycache__/`
- `backend/data/` (SQLite database and 75.7 MB CSV)
- `node_modules/`

**Important:** We must protect these files before our first Git commit. Don't run `git add` yet. 😊

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air filesure-cin-checker % cat .gitignore</strong></p>&#10;<h1>Logs</h1>&#10;<p style="margin:0 0 8px"><strong>logs<br><em>.log<br>npm-debug.log</em><br>yarn-debug.log*<br>yarn-error.log*<br>pnpm-debug.log*<br>lerna-debug.log*</strong></p>&#10;<p style="margin:0 0 8px"><strong>node_modules<br>dist<br>dist-ssr<br>*.local</strong></p>&#10;<h1>Editor directories and files</h1>&#10;<p style="margin:0 0 8px"><strong>.vscode/*<br>!.vscode/extensions.json<br>.idea<br>.DS_Store<br>*.suo<br><em>.ntvs</em><br>*.njsproj<br>*.sln<br>*.sw?<br>backend/.env%<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

Good! Your current `.gitignore` already excludes `backend/.env`, but it's missing a few important entries.

Let's improve it before uploading FileSure to GitHub.

### Step 12 — Replace `.gitignore`

Open the `.gitignore` file in your project root:

`filesure-cin-checker/.gitignore`

Delete everything and paste this complete replacement:

```gitignore
# Dependencies
node_modules/

# Build files
dist/
dist-ssr/

# Python virtual environment
.venv/
venv/
__pycache__/
*.py[cod]

# Environment variables and secrets
.env
.env.*
!.env.example
backend/.env

# Database and downloaded datasets
backend/data/
*.db
*.sqlite
*.sqlite3
*.csv

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# Local configuration
*.local

# Editor files
.vscode/
.idea/
.DS_Store
```

### Step 13 — Verify the protection

Save the file using **Command + S**.

Then run:

```bash
git status
```

Send me the output.

We want to see your source code and project files listed, but **not** your `.env`, `.venv`, CSV or SQLite database.

Once that's confirmed, we'll create your first Git commit! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air filesure-cin-checker % git status<br>On branch main</strong></p>&#10;<p style="margin:0 0 8px"><strong>No commits yet</strong></p>&#10;<p style="margin:0 0 8px"><strong>Untracked files:<br>  (use &quot;git add &lt;file&gt;...&quot; to include in what will be committed)<br>        .gitignore<br>        README.md<br>        backend/<br>        eslint.config.js<br>        index.html<br>        package-lock.json<br>        package.json<br>        public/<br>        src/<br>        vite.config.js</strong></p>&#10;<p style="margin:0 0 8px"><strong>nothing added to commit but untracked files present (use &quot;git add&quot; to track)<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

Perfect! Your `.gitignore` is working at the project level. The `backend/` folder appearing is normal because we want to upload the backend source code.

Before committing, let's verify that the sensitive files are actually ignored.

### Step 13 — Final security check

Run:

```bash
git check-ignore -v backend/.env backend/.venv backend/data/filesure.db backend/data/tamil_nadu_companies.csv
```

You should see all four paths listed with matching `.gitignore` rules.

This confirms that:
- API key is protected.
- Python virtual environment is excluded.
- SQLite database is excluded.
- Large CSV dataset is excluded.

Send me the output. Then we'll make your first Git commit! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>v backend/.venv backend/data/filesure.db backend/data/tamil_nadu_companies.csv<br>.gitignore:19:backend/.env    backend/.env<br>.gitignore:10:.venv/    backend/.venv<br>.gitignore:22:backend/data/   backend/data/filesure.db<br>.gitignore:22:backend/data/   backend/data/tamil_nadu_companies.csv<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

Excellent!! 🎉 All four sensitive paths are successfully ignored.

<badge color="success">Security check passed</badge>

- `.env` — protected.
- `.venv` — protected.
- `filesure.db` — protected.
- `tamil_nadu_companies.csv` — protected.

### Step 14 — Stage your project files

Now we'll prepare the source code for your first Git commit.

Run:

```bash
git add .
```

Then:

```bash
git status
```

You should see your source files under **Changes to be committed**.

Check that no `.env`, `.venv`, CSV or database files appear.

Send me the output. We'll create the first commit next! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker % git status<br>On branch main</strong></p>&#10;<p style="margin:0 0 8px"><strong>No commits yet</strong></p>&#10;<p style="margin:0 0 8px"><strong>Changes to be committed:<br>  (use &quot;git rm --cached &lt;file&gt;...&quot; to unstage)<br>        new file:   .gitignore<br>        new file:   README.md<br>        new file:   backend/import_database.py<br>        new file:   backend/main.py<br>        new file:   backend/test_api.py<br>        new file:   backend/test_database.py<br>        new file:   eslint.config.js<br>        new file:   index.html<br>        new file:   package-lock.json<br>        new file:   package.json<br>        new file:   public/favicon.svg<br>        new file:   public/icons.svg<br>        new file:   src/App.css<br>        new file:   src/App.jsx<br>        new file:   src/assets/hero.png<br>        new file:   src/assets/react.svg<br>        new file:   src/assets/vite.svg<br>        new file:   src/index.css<br>        new file:   src/main.jsx<br>        new file:   src/utils/identifierValidator.js<br>        new file:   vite.config.js</strong></p>&#10;<p style="margin:0 0 8px"><strong>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

PERFECT! 🎉 Your Git staging looks clean.

I can see:
- React frontend files included.
- FastAPI backend files included.
- Database import scripts included.
- `.gitignore` included.
- No API keys, CSV files, SQLite database or virtual environment included.

### Step 15 — Create your first Git commit

Run:

```bash
git commit -m "Initial commit: FileSure CIN and LLPIN checker"
```

This saves your current project version in Git.

You should see a message confirming that the files were committed.

**Send me the terminal output.** Next, we'll create your GitHub repository and connect it to your local project. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker % git commit -m &quot;Initial commit: FileSure CIN and LLPIN checker&quot;<br>[main (root-commit) ae98bf6] Initial commit: FileSure CIN and LLPIN checker<br> Committer: SriBhuma S <a href="mailto:sribhumas@SriBhumas-MacBook-Air.local">sribhumas@SriBhumas-MacBook-Air.local</a><br>Your name and email address were configured automatically based<br>on your username and hostname. Please check that they are accurate.<br>You can suppress this message by setting them explicitly. Run the<br>following command and follow the instructions in your editor to edit<br>your configuration file:</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>git config --global --edit&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>After doing this, you may fix the identity used for this commit with:</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>git commit --amend --reset-author&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong> 21 files changed, 4810 insertions(+)<br> create mode 100644 .gitignore<br> create mode 100644 README.md<br> create mode 100644 backend/import_database.py<br> create mode 100644 backend/main.py<br> create mode 100644 backend/test_api.py<br> create mode 100644 backend/test_database.py<br> create mode 100644 eslint.config.js<br> create mode 100644 index.html<br> create mode 100644 package-lock.json<br> create mode 100644 package.json<br> create mode 100644 public/favicon.svg<br> create mode 100644 public/icons.svg<br> create mode 100644 src/App.css<br> create mode 100644 src/App.jsx<br> create mode 100644 src/assets/hero.png<br> create mode 100644 src/assets/react.svg<br> create mode 100644 src/assets/vite.svg<br> create mode 100644 src/index.css<br> create mode 100644 src/main.jsx<br> create mode 100644 src/utils/identifierValidator.js<br> create mode 100644 vite.config.js<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

YAYYY!! 🎉 Your first Git commit was successful!

**First commit** | <badge color="success">Successful</badge>

**Commit ID:** `ae98bf6`

**Files committed:** 21

**Commit message:** Initial commit: FileSure CIN and LLPIN checker

One small thing: Git automatically used your Mac's local email address. Let's configure your GitHub identity so your commits can be correctly associated with your GitHub account.

### Step 16 — Configure Git identity

Use the name and email associated with your GitHub account.

Run these commands, replacing the placeholders:

```bash
git config --global user.name "Your GitHub Name"
git config --global user.email "Your GitHub Email"
```

Then run:

```bash
git config --global user.name
git config --global user.email
```

You don't need to share your email here. Just tell me when you've configured it.

Then we'll update the author on the first commit and create your GitHub repository. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker % git config --global user.name S<br>riBhuma git config --global user.email sribhuma<br><a href="mailto:04@gmail.com">04@gmail.com</a><br>usage: git config [&lt;options&gt;]</strong></p>&#10;<p style="margin:0 0 8px"><strong>Config file location<br>    --global              use global config file<br>    --system              use system config file<br>    --local               use repository config file<br>    --worktree            use per-worktree config file<br>    -f, --file &lt;file&gt;     use given config file<br>    --blob &lt;blob-id&gt;      read config from given blob object</strong></p>&#10;<p style="margin:0 0 8px"><strong>Action<br>    --get                 get value: name [value-pattern]<br>    --get-all             get all values: key [value-pattern]<br>    --get-regexp          get values for regexp: name-regex [value-pattern]<br>    --get-urlmatch        get value specific for the URL: section[.var] URL<br>    --replace-all         replace all matching variables: name value [value-pattern]<br>    --add                 add a new variable: name value<br>    --unset               remove a variable: name [value-pattern]<br>    --unset-all           remove all matches: name [value-pattern]<br>    --rename-section      rename section: old-name new-name<br>    --remove-section      remove a section: name<br>    -l, --list            list all<br>    --fixed-value         use string equality when comparing values to &#39;value-pattern&#39;<br>    -e, --edit            open an editor<br>    --get-color           find the color configured: slot [default]<br>    --get-colorbool       find the color setting: slot [stdout-is-tty]</strong></p>&#10;<p style="margin:0 0 8px"><strong>Type<br>    -t, --type &lt;type&gt;     value is given this type<br>    --bool                value is &quot;true&quot; or &quot;false&quot;<br>    --int                 value is decimal number<br>    --bool-or-int         value is --bool or --int<br>    --bool-or-str         value is --bool or string<br>    --path                value is a path (file or directory name)<br>    --expiry-date         value is an expiry date</strong></p>&#10;<p style="margin:0 0 8px"><strong>Other<br>    -z, --null            terminate values with NUL byte<br>    --name-only           show variable names only<br>    --includes            respect include directives on lookup<br>    --show-origin         show origin of config (file, standard input, blob, command line)<br>    --show-scope          show scope of config (worktree, local, global, system, command)<br>    --default &lt;value&gt;     with --get, use default value when missing entry</strong></p>&#10;<p style="margin:0 0 8px"><strong>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

No worries! 😊 The command got split into multiple lines, so Git couldn't understand it.

Let's run them **one at a time**.

**Step 1 – Set your GitHub name**

Copy and paste this as a single line:

```bash
git config --global user.name "SriBhuma"
```

**Step 2 – Set your email**

Use the email linked to your GitHub account:

```bash
git config --global user.email "your-email@example.com"
```

Replace the example with your actual email.

**Step 3 – Verify**

```bash
git config --global user.name
git config --global user.email
```

Send me the output (you can hide your email). Then we'll update the commit author and move to GitHub! 🚀

---

If you want, I can:

- Add LLPIN verification errors
- Implement search history feature
- Integrate client-side caching
