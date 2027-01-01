# Continue Coding
 (4)

Next, we'll test whether the new API can retrieve **Tamil Nadu company records specifically**, instead of returning the default 10 records.

### Step 1: Update `backend/test_api.py`

Find this section:

```python
params = {
    "format": "json",
    "api-key": API_KEY
}
```

Replace it with:

```python
params = {
    "format": "json",
    "api-key": API_KEY,
    "filters[CompanyStateCode]": "tamil nadu"
}
```

Save the file using **Command + S**.

This will test the state filter using the value format shown in the dataset.

**Tell me when you've saved it.** We'll run the test next.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>u have the summary of previous chat write</strong></p></td></tr></tbody></table>

Yes! I have the full summary of our previous **CIN Checker (FileSure) project**. We can continue right where we stopped. 😊

### Where we left off

- Your React + Vite frontend is working.
- CIN and LLPIN structural validation is completed.
- The official Ministry of Corporate Affairs company dataset API is successfully connected.
- Your Python backend test returned **3,738,721 total records**.
- We successfully received company details, including CIN, company name, and company status.
- Your new API key is saved privately in `backend/.env`.

### Our current step

We are testing whether the API can retrieve companies state-wise, starting with Tamil Nadu.

You were asked to update `backend/test_api.py`.

Replace the existing `params` section with:

```python
params = {
    "format": "json",
    "api-key": API_KEY,
    "filters[CompanyStateCode]": "tamil nadu"
}
```

**First, have you saved this change?**

We'll continue one step at a time, just like before. I won't skip ahead.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>import os<br>import requests<br>from dotenv import load_dotenv</strong></p>&#10;<p style="margin:0 0 8px"><strong>load_dotenv</strong></p>&#10;<p style="margin:0 0 8px"><strong>API_KEY = os.getenv(&quot;DATA_GOV_API_KEY&quot;)</strong></p>&#10;<p style="margin:0 0 8px"><strong>API_URL = &quot;<a href="https://www.data.gov.in/backend/dataapi/v1/resource/4dbe5667-7b6b-41d7-82af-211562424d9a">https://www.data.gov.in/backend/dataapi/v1/resource/4dbe5667-7b6b-41d7-82af-211562424d9a</a>&quot;</strong></p>&#10;<p style="margin:0 0 8px"><strong>if not API_KEY:<br>    print(&quot;Error: API key not found in .env&quot;)<br>    exit</strong></p>&#10;<p style="margin:0 0 8px"><strong>params = {<br>    &quot;format&quot;: &quot;json&quot;,<br>    &quot;api-key&quot;: API_KEY<br>}</strong></p>&#10;<p style="margin:0 0 8px"><strong>headers = {<br>    &quot;User-Agent&quot;: &quot;Mozilla/5.0&quot;,<br>    &quot;Accept&quot;: &quot;application/json&quot;<br>}</strong></p>&#10;<p style="margin:0 0 8px"><strong>print(&quot;Connecting to data.gov.in...&quot;)</strong></p>&#10;<p style="margin:0 0 8px"><strong>try:<br>    response = requests.get(<br>        API_URL,<br>        params=params,<br>        headers=headers,<br>        timeout=120<br>    )</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>response.raise_for_status()&#10;&#10;data = response.json()&#10;&#10;print(&quot;\nAPI Connection Successful!&quot;)&#10;print(&quot;Total records:&quot;, data.get(&quot;total&quot;))&#10;print(&quot;Records received:&quot;, data.get(&quot;count&quot;))&#10;&#10;records = data.get(&quot;records&quot;, [])&#10;&#10;if records:&#10;    print(&quot;\nFirst company:&quot;)&#10;    print(&quot;CIN:&quot;, records[0].get(&quot;CIN&quot;))&#10;    print(&quot;Company Name:&quot;, records[0].get(&quot;CompanyName&quot;))&#10;    print(&quot;Company Status:&quot;, records[0].get(&quot;CompanyStatus&quot;))&#10;else:&#10;    print(&quot;\nNo company records returned.&quot;)&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>except requests.exceptions.RequestException as error:<br>    print(&quot;\nAPI Request Failed:&quot;, error)</strong></p>&#10;<p style="margin:0 0 8px"><strong>except ValueError:<br>    print(&quot;\nThe API did not return valid JSON.&quot;)</strong></p>&#10;<p style="margin:0 0 8px"><strong>can u replace and give me the entire code ?</strong></p></td></tr></tbody></table>

Yes! Replace the **entire contents** of `backend/test_api.py` with this updated code.

```python
import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("DATA_GOV_API_KEY")

API_URL = "https://www.data.gov.in/backend/dataapi/v1/resource/4dbe5667-7b6b-41d7-82af-211562424d9a"

if not API_KEY:
    print("Error: API key not found in .env")
    exit()

# Fetch only Tamil Nadu company records
params = {
    "format": "json",
    "api-key": API_KEY,
    "filters[CompanyStateCode]": "tamil nadu"
}

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
}

print("Connecting to data.gov.in...")
print("Fetching Tamil Nadu company records...")

try:
    response = requests.get(
        API_URL,
        params=params,
        headers=headers,
        timeout=120
    )

    response.raise_for_status()

    data = response.json()

    print("\nAPI Connection Successful!")
    print("Total records:", data.get("total"))
    print("Records received:", data.get("count"))

    records = data.get("records", [])

    if records:
        print("\nFirst company:")

        print("CIN:", records[0].get("CIN"))
        print("Company Name:", records[0].get("CompanyName"))
        print("Company Status:", records[0].get("CompanyStatus"))
        print("State:", records[0].get("CompanyStateCode"))
    else:
        print("\nNo company records returned for Tamil Nadu.")

except requests.exceptions.RequestException as error:
    print("\nAPI Request Failed:", error)

except ValueError:
    print("\nThe API did not return valid JSON.")
```

### Now do this

1. Save the file using **Command + S**.
2. Open your VS Code terminal.
3. Make sure you're inside the `backend` folder and `(.venv)` is active.
4. Run:

```bash
python test_api.py
```

Send me the complete terminal output. We'll check whether the Tamil Nadu filter works before moving forward.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python test_api.py<br>Connecting to data.gov.in...</strong></p>&#10;<p style="margin:0 0 8px"><strong>Fetching Tamil Nadu company records...</strong></p>&#10;<p style="margin:0 0 8px"><strong>API Connection Successful!<br>Total records: 255212<br>Records received: 10</strong></p>&#10;<p style="margin:0 0 8px"><strong>First company:<br>CIN: U14106TZ2008PTC014678<br>Company Name: SHASHWATH MINERLS PRIVATE LIMITED<br>Company Status: Strike Off<br>State: tamil nadu<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

Yesss!! 🎉 We've successfully filtered the official company dataset for **Tamil Nadu**!

**Tamil Nadu API test** | <badge color="success">Successful</badge>

<grid columns={2} gap={3}>
<grid-item>
**255,212**

*Total Tamil Nadu records*

</grid-item>
<grid-item>
**10**

*Records received in this request*

</grid-item>
</grid>

---

**First company returned**

- CIN: `U14106TZ2008PTC014678`
- Company: SHASHWATH MINERLS PRIVATE LIMITED
- Status: Strike Off
- State: Tamil Nadu

This confirms two important things:

1. The API accepts our Tamil Nadu state filter.
2. It reports 255,212 matching records, even though it currently returns only 10 records per request.

### Next step: Pagination

We need to retrieve more than 10 records by testing the API's `limit` parameter.

**For now, don't change anything.**

Our next task is to test whether we can request 100 records at a time. Once that works, we'll build the system to retrieve and search company records efficiently.

We're making real progress with FileSure! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>ok next</strong></p></td></tr></tbody></table>

Great! Now let's test whether the API can return **100 Tamil Nadu company records in one request** instead of just 10.

### Step 1: Update `backend/test_api.py`

Replace the entire file with this code:

```python
import os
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
    "limit": 100
}

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
}

print("Connecting to data.gov.in...")
print("Fetching 100 Tamil Nadu company records...")

try:
    response = requests.get(
        API_URL,
        params=params,
        headers=headers,
        timeout=120
    )

    response.raise_for_status()

    data = response.json()

    records = data.get("records", [])

    print("\nAPI Connection Successful!")
    print("Total Tamil Nadu records:", data.get("total"))
    print("Records received:", data.get("count"))

    print("\nFirst company records:")

    for company in records[:5]:
        print("------------------------------")
        print("CIN:", company.get("CIN"))
        print("Company Name:", company.get("CompanyName"))
        print("Status:", company.get("CompanyStatus"))

except requests.exceptions.RequestException as error:
    print("\nAPI Request Failed:", error)

except ValueError:
    print("\nThe API did not return valid JSON.")
```

### Step 2: Run the test

Save the file (`Command + S`) and execute:

```bash
python test_api.py
```

Send me the terminal output.

**Our target:** `Records received: 100`. If it still returns 10, we'll investigate the API's pagination parameters.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>done.. next</strong></p></td></tr></tbody></table>

Perfect! Now let's check the result of our 100-record test.

In your VS Code terminal, run:

```bash
python test_api.py
```

Then send me the complete terminal output.

We need to confirm whether the API returns 100 records or still limits us to 10 before moving to the next step.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python test_api.py<br>Connecting to data.gov.in...<br>Fetching 100 Tamil Nadu company records...</strong></p>&#10;<p style="margin:0 0 8px"><strong>API Connection Successful!<br>Total Tamil Nadu records: 255212<br>Records received: 100</strong></p>&#10;<h2>First company records:</h2>&#10;<h2>CIN: U14106TZ2008PTC014678<br>Company Name: SHASHWATH MINERLS PRIVATE LIMITED<br>Status: Strike Off</h2>&#10;<h2>CIN: U14107TN2006PLC058816<br>Company Name: SRI SUBRAMANYA MINES &amp; MINERALS LIMITED<br>Status: Active</h2>&#10;<h2>CIN: U14107TN2006PLC058820<br>Company Name: SRI SWAMINATHA MINES &amp; MINERALS LIMITTED<br>Status: Active</h2>&#10;<h2>CIN: U14108TN1960PTC004149<br>Company Name: SOUTHERN INDUSTRIAL FABRICATORS PRIVATE LIMITED<br>Status: Strike Off</h2>&#10;<p style="margin:0 0 8px"><strong>CIN: U14108TN1988PTC015339<br>Company Name: SWAN STONARTS PRIVATE LIMITED<br>Status: Active<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

Excellent!! 🎉 The API successfully returned **100 records in one request**.

<badge color="success">100-record pagination test passed</badge>

This confirms:
- Tamil Nadu filtering works.
- The `limit` parameter works.
- We can request records in batches instead of being restricted to 10.

Our next step is to test **pagination using `offset`**. This is important because we need to move from the first 100 companies to the next 100, without downloading duplicates.

### Step 2: Test the next 100 records

Open `backend/test_api.py` and replace the entire code with this:

```python
import os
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
    "limit": 100,
    "offset": 100
}

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
}

print("Connecting to data.gov.in...")
print("Fetching Tamil Nadu records 101 to 200...")

try:
    response = requests.get(
        API_URL,
        params=params,
        headers=headers,
        timeout=120
    )

    response.raise_for_status()

    data = response.json()
    records = data.get("records", [])

    print("\nAPI Connection Successful!")
    print("Total Tamil Nadu records:", data.get("total"))
    print("Records received:", data.get("count"))

    if records:
        print("\nFirst company in this batch:")
        print("CIN:", records[0].get("CIN"))
        print("Company Name:", records[0].get("CompanyName"))
        print("Status:", records[0].get("CompanyStatus"))

        print("\nLast company in this batch:")
        print("CIN:", records[-1].get("CIN"))
        print("Company Name:", records[-1].get("CompanyName"))
    else:
        print("\nNo records returned.")

except requests.exceptions.RequestException as error:
    print("\nAPI Request Failed:", error)

except ValueError:
    print("\nThe API did not return valid JSON.")
```

### Step 3: Run it

Save (`Command + S`) and execute:

```bash
python test_api.py
```

Send me the output.

**What we're checking:** Whether `offset: 100` returns the next 100 companies rather than repeating the first 100.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>how many times we have to fetch ?</strong></p></td></tr></tbody></table>

For Tamil Nadu, the dataset contains **255,212 company records**.

If we fetch 100 records per request:

\[
255,212 \div 100 = 2,552.12
\]

So we need **2,553 API requests** to retrieve all records.

| Records per request | Total requests |
|---:|---:|
| 100 | 2,553 |
| 500 | 511 |
| 1,000 | 256 |
| 5,000 | 52 |
| 10,000 | 26 |

### My suggestion

Let's test whether the API accepts 1,000 records per request. That would reduce the number of requests significantly.

We don't need to manually fetch thousands of times. We'll write Python code to automate the process using pagination.

**One important thing:** We should also check the API's request limits and maximum allowed batch size before downloading the complete dataset.

Let's test 1,000 records next.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>ok</strong></p></td></tr></tbody></table>

Great! Let's test whether the API accepts **1,000 records per request**.

In `backend/test_api.py`, replace the entire code with:

```python
import os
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
    "limit": 1000,
    "offset": 0
}

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
}

print("Connecting to data.gov.in...")
print("Testing 1,000-record request...")

try:
    response = requests.get(
        API_URL,
        params=params,
        headers=headers,
        timeout=120
    )

    response.raise_for_status()

    data = response.json()
    records = data.get("records", [])

    print("\nAPI Connection Successful!")
    print("Total Tamil Nadu records:", data.get("total"))
    print("Records received:", data.get("count"))

    if records:
        print("\nFirst company:", records[0].get("CompanyName"))
        print("Last company:", records[-1].get("CompanyName"))

except requests.exceptions.RequestException as error:
    print("\nAPI Request Failed:", error)

except ValueError:
    print("\nThe API did not return valid JSON.")
```

Save and run:

```bash
python test_api.py
```

Send me the output. We'll see whether 1,000 is supported!

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python test_api.py<br>Connecting to data.gov.in...<br>Testing 1,000-record request...</strong></p>&#10;<p style="margin:0 0 8px"><strong>API Connection Successful!<br>Total Tamil Nadu records: 255212<br>Records received: 1000</strong></p>&#10;<p style="margin:0 0 8px"><strong>First company: SHASHWATH MINERLS PRIVATE LIMITED<br>Last company: VIJAY FERTILISERS PRIVATE LIMITED<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

Fantastic!! 🎉 The API accepts **1,000 records per request** successfully.

Our Tamil Nadu dataset has 255,212 records, so now we need approximately **256 requests** instead of 2,553.

**Pagination test** | <badge color="success">Passed</badge>

**1,000**

Records received in one request

---

- State filter: Working
- Batch size: 1,000
- Total records: 255,212
- Estimated requests: 256

Now let's stop testing individual requests and build an automated downloader.

### Next step: Verify pagination

Before downloading all 255,212 records, let's confirm that `offset=1000` returns a different batch.

Replace the entire `backend/test_api.py` with:

```python
import os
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
    "limit": 1000,
    "offset": 1000
}

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
}

print("Fetching the second batch of Tamil Nadu companies...")

try:
    response = requests.get(
        API_URL,
        params=params,
        headers=headers,
        timeout=120
    )

    response.raise_for_status()

    data = response.json()
    records = data.get("records", [])

    print("\nAPI Connection Successful!")
    print("Total records:", data.get("total"))
    print("Records received:", data.get("count"))

    if records:
        print("\nFirst company in second batch:")
        print("CIN:", records[0].get("CIN"))
        print("Company:", records[0].get("CompanyName"))

        print("\nLast company in second batch:")
        print("CIN:", records[-1].get("CIN"))
        print("Company:", records[-1].get("CompanyName"))
    else:
        print("\nNo records returned.")

except requests.exceptions.RequestException as error:
    print("\nAPI Request Failed:", error)

except ValueError:
    print("\nInvalid JSON response.")

```

Run:

```bash
python test_api.py
```

Send me the output. If this works, we'll create the automated downloader that saves all Tamil Nadu company records into a CSV file.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>how long will it take ??</strong></p></td></tr></tbody></table>

For all **255,212 Tamil Nadu records**, using 1,000 records per request:

- Total requests: **256**
- Each request has a timeout limit of 120 seconds, but that doesn't mean every request takes 120 seconds.
- Actual download time depends on the API response speed and server limits.

My rough planning estimate is **a few minutes to 15 minutes**, but we need to test actual response times first.

We'll also add:
- Automatic pagination.
- Progress display (e.g., 50,000 / 255,212).
- Automatic retry if a request fails.
- CSV export.

So you won't have to manually run 256 requests! 😊

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>y can&#39;t we retrieve data in one single time ?</strong></p></td></tr></tbody></table>

We actually *can try* retrieving all 255,212 records in one request. The reason we haven't done that yet is that the API may impose a maximum `limit`.

Currently, we know:
- `limit=10` → 10 records
- `limit=100` → 100 records
- `limit=1000` → 1,000 records

We haven't tested larger limits.

### My suggestion

Let's test `limit=10000` first.

If it works, we'll need only around 26 requests. If the API accepts all 255,212 in one request, even better!

**One important point:** A very large response might time out or be rejected, even if the API accepts the requested limit.

Would you like me to give you the complete code to test 10,000 records?

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>ok</strong></p></td></tr></tbody></table>

Let's test **10,000 records in one request**.

### Step 1: Replace the entire `backend/test_api.py` code

```python
import os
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
    "limit": 10000,
    "offset": 0
}

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
}

print("Connecting to data.gov.in...")
print("Testing 10,000-record request...")

try:
    response = requests.get(
        API_URL,
        params=params,
        headers=headers,
        timeout=180
    )

    response.raise_for_status()

    data = response.json()
    records = data.get("records", [])

    print("\nAPI Connection Successful!")
    print("Total Tamil Nadu records:", data.get("total"))
    print("Records received:", data.get("count"))

    if records:
        print("\nFirst company:", records[0].get("CompanyName"))
        print("Last company:", records[-1].get("CompanyName"))

except requests.exceptions.RequestException as error:
    print("\nAPI Request Failed:", error)

except ValueError:
    print("\nThe API did not return valid JSON.")

```

### Step 2: Run

Save the file and execute:

```bash
python test_api.py
```

Send me the output. We'll see whether the API supports 10,000 records per request!

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python test_api.py<br>Connecting to data.gov.in...<br>Testing 10,000-record request...</strong></p>&#10;<p style="margin:0 0 8px"><strong>API Connection Successful!<br>Total Tamil Nadu records: 255212<br>Records received: 10000</strong></p>&#10;<p style="margin:0 0 8px"><strong>First company: SHASHWATH MINERLS PRIVATE LIMITED<br>Last company: SGS LOGISTIC SERVICES PRIVATE LIMITED<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

Amazing!! 🎉 The API successfully returned **10,000 records in a single request**.

That means we have reduced the number of requests dramatically.

<badge color="success">10,000-record test passed</badge>
**26 requests**

Estimated requests for all 255,212 Tamil Nadu records

---

| Batch size | Requests |
|---:|---:|
| 100 | 2,553 |
| 1,000 | 256 |
| 10,000 | 26 |

Now let's test whether the API can handle the entire **255,212 records in one request**. We haven't established its maximum limit yet.

### Next: Test the full Tamil Nadu dataset

Replace the entire `backend/test_api.py` code with:

```python
import os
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
print("Requesting ALL Tamil Nadu company records...")
print("Please wait. This may take some time.")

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

    print("\nAPI Connection Successful!")
    print("Total Tamil Nadu records:", data.get("total"))
    print("Records received:", data.get("count"))

    if records:
        print("\nFirst company:", records[0].get("CompanyName"))
        print("Last company:", records[-1].get("CompanyName"))

except requests.exceptions.RequestException as error:
    print("\nAPI Request Failed:", error)

except ValueError:
    print("\nThe API did not return valid JSON.")

```

Save and run:

```bash
python test_api.py
```

**Important:** This is only a test. Don't worry if it fails or returns fewer records; the server may impose a maximum response size.

Let's see whether we can retrieve everything in one request!

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python test_api.py<br>Connecting to data.gov.in...<br>Requesting ALL Tamil Nadu company records...<br>Please wait. This may take some time.</strong></p>&#10;<p style="margin:0 0 8px"><strong>API Connection Successful!<br>Total Tamil Nadu records: 255212<br>Records received: 255212</strong></p>&#10;<p style="margin:0 0 8px"><strong>First company: SHASHWATH MINERLS PRIVATE LIMITED<br>Last company: RAGHAVA HANUMANTHA LIFE SKILLS TRAINING INSTITUTE PRIVATE LIMITED<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

WAITTT!! WE DID IT!!! 🎉🔥

The API successfully returned **all 255,212 Tamil Nadu company records in ONE SINGLE REQUEST!**

**Full dataset retrieval** | <badge color="success">100% successful</badge>

**255,212 / 255,212**

Company records received

Relative throughput: 100%

- State: Tamil Nadu
- Requests: 1
- First record: SHASHWATH MINERLS PRIVATE LIMITED
- Last record: RAGHAVA HANUMANTHA LIFE SKILLS TRAINING INSTITUTE PRIVATE LIMITED

This is a major breakthrough for FileSure. We don't need 256 requests for Tamil Nadu!

### Next step: Save all records into a CSV file

One important thing: The previous test retrieved all records, but it didn't save them permanently. The data was held in memory and disappeared when the script finished.

Now we'll save all 255,212 companies into a CSV file.

**1. Open `backend/test_api.py`.**

Replace the entire code with:

```python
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
```

**2. Save and run:**

```bash
python test_api.py
```

**3. Expected result:**

Your backend folder will now contain:

```text
backend/
├── data/
│   └── tamil_nadu_companies.csv
├── .env
├── .venv/
└── test_api.py
```

This CSV will contain all available company fields, not just CIN and company name.

Send me the terminal output after running it. Next, we'll verify the CSV and connect this dataset to FileSure's CIN search functionality. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python test_api.py<br>Connecting to data.gov.in...<br>Downloading Tamil Nadu company records...</strong></p>&#10;<p style="margin:0 0 8px"><strong>Records received: 255212</strong></p>&#10;<p style="margin:0 0 8px"><strong>SUCCESS! All records saved.<br>Total companies saved: 255212<br>CSV file: data/tamil_nadu_companies.csv<br>File size: 75.7 MB<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

OMGGG!! 🎉🔥 We have successfully downloaded and saved **all 255,212 Tamil Nadu company records!**

**Tamil Nadu dataset** | <badge color="success">Saved successfully</badge>

**255,212**
**Company records**

---

File size
 | **75.7 MB**

Format
 | **CSV**

Location
 | **backend/data/**

Filename
 | **tamil_nadu_companies.csv**

### Next step: Verify the downloaded dataset

Before connecting it to our frontend, let's check whether the CSV contains all the records and whether CIN values are searchable.

Open your terminal and run:

```bash
python -c "import pandas as pd; df=pd.read_csv('data/tamil_nadu_companies.csv'); print('Total records:',len(df)); print('\nColumns:',df.columns.tolist()); print('\nFirst 5 companies:'); print(df[['CIN','CompanyName','CompanyStatus']].head())"
```

If pandas is not installed, run:

```bash
pip install pandas
```

Then run the first command again.

Send me the output.

**After verification:** We'll build the actual CIN lookup using this local dataset, so users can enter a CIN and get company details without downloading the dataset again for every search. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>installed</strong></p></td></tr></tbody></table>

Great! Now run this command in your backend terminal:

```bash
python -c "import pandas as pd; df=pd.read_csv('data/tamil_nadu_companies.csv'); print('Total records:',len(df)); print('\nColumns:',df.columns.tolist()); print('\nFirst 5 companies:'); print(df[['CIN','CompanyName','CompanyStatus']].head())"
```

This will verify:
1. All 255,212 records are present.
2. Company information columns are available.
3. CIN, company name and status are readable.

Send me the terminal output. 😊

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Book-Air backend % python -c &quot;import pandas as pd; df=pd.read_csv(&#39;data/tamil_nadu_companies.csv&#39;); print(&#39;Total records:&#39;,len(df)); print(&#39;\nColumns:&#39;,df.columns.tolist); print(&#39;\nFirst 5 companies:&#39;); print(df[[&#39;CIN&#39;,&#39;CompanyName&#39;,&#39;CompanyStatus&#39;]].head)&quot;<br>Total records: 255212</strong></p>&#10;<p style="margin:0 0 8px"><strong>Columns: [&#39;CIN&#39;, &#39;CompanyName&#39;, &#39;CompanyROCcode&#39;, &#39;CompanyCategory&#39;, &#39;CompanySubCategory&#39;, &#39;CompanyClass&#39;, &#39;AuthorizedCapital&#39;, &#39;PaidupCapital&#39;, &#39;CompanyRegistrationdate_date&#39;, &#39;Registered_Office_Address&#39;, &#39;Listingstatus&#39;, &#39;CompanyStatus&#39;, &#39;CompanyStateCode&#39;, &#39;CompanyIndian/Foreign Company&#39;, &#39;nic_code&#39;, &#39;CompanyIndustrialClassification&#39;]</strong></p>&#10;<p style="margin:0 0 8px"><strong>First 5 companies:<br>                     CIN  ... CompanyStatus<br>0  U14106TZ2008PTC014678  ...    Strike Off<br>1  U14107TN2006PLC058816  ...        Active<br>2  U14107TN2006PLC058820  ...        Active<br>3  U14108TN1960PTC004149  ...    Strike Off<br>4  U14108TN1988PTC015339  ...        Active</strong></p>&#10;<p style="margin:0 0 8px"><strong>[5 rows x 3 columns]<br>(.venv) sribhumas@SriBhumas-MacBook-Air backend %</strong></p></td></tr></tbody></table>

Yesss! 🎉 We have successfully verified the dataset!

<badge color="success">CSV verified</badge>

- **Total companies:** 255,212
- **State:** Tamil Nadu
- **Columns:** 16
- **Company CIN, name and status:** Available
- **File:** `backend/data/tamil_nadu_companies.csv`

Now we can connect this data to FileSure so that entering a CIN checks whether the company exists and displays its registered details and status.

## Next step: Create a SQLite database

Instead of searching a large CSV file every time, we'll convert it into a database. This will make company searches faster.

**Step 1:** Make sure your terminal is inside the `backend` folder and the virtual environment is active.

Run this command:

```bash
pwd
```

Send me the output. We'll proceed one step at a time.

---

If you want, I can:

- Create SQLite DB from CSV
- Explain API data retrieval process
- Summarize CSV verification and next steps
