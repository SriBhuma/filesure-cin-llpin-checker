# Continue Coding
 (9)

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>==&gt; Available at your primary URL <a href="https://filesure-backend-h71u.onrender.com">https://filesure-backend-h71u.onrender.com</a></strong></p></td></tr></tbody></table>

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>lets continue with previous chat</strong></p></td></tr></tbody></table>

Yesss! ❤️ Let's continue exactly where we stopped in the **FileSure – CIN & LLPIN Checker** project.

<badge color="success">Backend successfully deployed</badge>

Your live backend URL:

https://filesure-backend-h71u.onrender.com

### Where we are now

- GitHub repository created and code pushed.
- Tamil Nadu company and LLP database included.
- Backend deployed successfully on Render.
- Next: connect the React frontend to the live backend and deploy it on Vercel.

### Step 26 – Update frontend API connection

Before deploying the frontend, we need to check how `App.jsx` currently connects to the backend.

Open your Mac Terminal and run:

```bash
cd ~/Desktop/filesure-cin-checker
```

Then run:

```bash
cat src/App.jsx
```

**Send me the output.**

I'll check the existing code and give you the exact changes (full file replacement if needed). We'll do this one step at a time, just like before. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>{&quot;message&quot;:&quot;Welcome to FileSure CIN &amp; LLPIN Checker API&quot;,&quot;status&quot;:&quot;Running&quot;}</strong></p></td></tr></tbody></table>

Perfect! 🎉 This confirms your **FileSure backend is live and responding successfully** on Render.

<badge color="success">Backend API working</badge>

Now let's connect the frontend.

### Step 26 – Check `App.jsx`

In your Mac Terminal, run:

```bash
cd ~/Desktop/filesure-cin-checker
cat src/App.jsx
```

Send me the output here.

I'll update the API connection to use:

`https://filesure-backend-h71u.onrender.com`

Then we'll deploy the frontend on Vercel. One step at a time! ❤️

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Last login: Tue Dec 29 20:44:08 on console<br>sribhumas@SriBhumas-MacBook-Air ~ % cd ~/Desktop/filesure-cin-checker<br>cat src/App.jsx</strong></p>&#10;<p style="margin:0 0 8px"><strong>import { useState } from &#39;react&#39;<br>import { validateIdentifier } from &#39;./utils/identifierValidator&#39;<br>import &#39;./App.css&#39;</strong></p>&#10;<p style="margin:0 0 8px"><strong>function App {<br>  const [identifierType, setIdentifierType] = useState(&#39;CIN&#39;)<br>  const [identifier, setIdentifier] = useState(&#39;&#39;)<br>  const [result, setResult] = useState(null)<br>  const [loading, setLoading] = useState(false)<br>  const [copied, setCopied] = useState(false)</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const handleTypeChange = (type) =&gt; {<br>    setIdentifierType(type)<br>    setIdentifier(&#39;&#39;)<br>    setResult(null)<br>    setCopied(false)<br>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const handleVerify = async  =&gt; {<br>    const validation = validateIdentifier(identifier, identifierType)</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>setResult(null)&#10;setCopied(false)&#10;&#10;if (!validation.valid) {&#10;  setResult(validation)&#10;  return&#10;}&#10;&#10;setLoading(true)&#10;&#10;try {&#10;  const endpoint = identifierType === &#39;CIN&#39;&#10;    ? `http://127.0.0.1:8000/api/search?cin=${encodeURIComponent(identifier.trim())}`&#10;    : `http://127.0.0.1:8000/api/search-llp?llpin=${encodeURIComponent(identifier.trim())}`&#10;&#10;  const response = await fetch(endpoint)&#10;&#10;  if (!response.ok) {&#10;    throw new Error(&#39;Unable to connect to the verification service.&#39;)&#10;  }&#10;&#10;  const data = await response.json()&#10;&#10;  setResult({&#10;    ...validation,&#10;    databaseChecked: true,&#10;    company: identifierType === &#39;CIN&#39; &amp;&amp; data.found ? data.company : null,&#10;    llp: identifierType === &#39;LLPIN&#39; &amp;&amp; data.found ? data.llp : null&#10;  })&#10;&#10;} catch (error) {&#10;  setResult({&#10;    ...validation,&#10;    databaseChecked: false,&#10;    lookupError: error.message&#10;  })&#10;} finally {&#10;  setLoading(false)&#10;}&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const getStatusClass = (status) =&gt; {<br>    const normalizedStatus = status?.trim.toLowerCase</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>if (normalizedStatus === &#39;active&#39;) {&#10;  return &#39;status-active&#39;&#10;}&#10;&#10;if (normalizedStatus === &#39;strike off&#39;) {&#10;  return &#39;status-inactive&#39;&#10;}&#10;&#10;return &#39;status-other&#39;&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const formatCurrency = (amount) =&gt; {<br>    if (amount === null || amount === undefined || amount === &#39;&#39;) {<br>      return &#39;Not Available&#39;<br>    }</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>const number = Number(amount)&#10;&#10;if (!Number.isFinite(number)) {&#10;  return &#39;Not Available&#39;&#10;}&#10;&#10;return number.toLocaleString(&#39;en-IN&#39;)&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const displayValue = (value) =&gt; {<br>    return value === null || value === undefined || value === &#39;&#39;<br>      ? &#39;Not Available&#39;<br>      : value<br>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const handleCopyIdentifier = async (value) =&gt; {<br>    try {<br>      await navigator.clipboard.writeText(value)<br>      setCopied(true)</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>  setTimeout(() =&gt; {&#10;    setCopied(false)&#10;  }, 2000)&#10;} catch {&#10;  setCopied(false)&#10;  alert(&#39;Unable to copy. Please copy the number manually.&#39;)&#10;}&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  return (<br>    &lt;div className=&quot;app&quot;&gt;<br>      &lt;header className=&quot;navbar&quot;&gt;<br>        &lt;div className=&quot;brand&quot;&gt;<br>          &lt;span className=&quot;brand-icon&quot;&gt;F&lt;/span&gt;<br>          &lt;span&gt;FileSure&lt;/span&gt;<br>        &lt;/div&gt;<br>        &lt;span className=&quot;nav-label&quot;&gt;CIN &amp; LLPIN Checker&lt;/span&gt;<br>      &lt;/header&gt;</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>  &lt;main className=&quot;main-content&quot;&gt;&#10;    &lt;section className=&quot;hero-section&quot;&gt;&#10;      &lt;span className=&quot;eyebrow&quot;&gt;COMPANY VERIFICATION TOOL&lt;/span&gt;&#10;      &lt;h1&gt;&#10;        Verify your company&#39;s&#10;        &lt;span&gt; identity.&lt;/span&gt;&#10;      &lt;/h1&gt;&#10;      &lt;p&gt;&#10;        Check your Company Identification Number or&#10;        Limited Liability Partnership Identification Number.&#10;      &lt;/p&gt;&#10;    &lt;/section&gt;&#10;&#10;    &lt;section className=&quot;checker-card&quot;&gt;&#10;      &lt;h2&gt;Registration Number Checker&lt;/h2&gt;&#10;      &lt;p className=&quot;card-description&quot;&gt;&#10;        Select your identification type and enter the number below.&#10;      &lt;/p&gt;&#10;&#10;      &lt;div className=&quot;type-selector&quot;&gt;&#10;        &lt;button&#10;          className={identifierType === &#39;CIN&#39; ? &#39;type-button active&#39; : &#39;type-button&#39;}&#10;          onClick={() =&gt; handleTypeChange(&#39;CIN&#39;)}&#10;        &gt;&#10;          CIN&#10;        &lt;/button&gt;&#10;&#10;        &lt;button&#10;          className={identifierType === &#39;LLPIN&#39; ? &#39;type-button active&#39; : &#39;type-button&#39;}&#10;          onClick={() =&gt; handleTypeChange(&#39;LLPIN&#39;)}&#10;        &gt;&#10;          LLPIN&#10;        &lt;/button&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;label htmlFor=&quot;identifier&quot;&gt;&#10;        {identifierType} Number&#10;      &lt;/label&gt;&#10;&#10;      &lt;input&#10;        id=&quot;identifier&quot;&#10;        type=&quot;text&quot;&#10;        value={identifier}&#10;        onChange={(e) =&gt; {&#10;          setIdentifier(e.target.value.toUpperCase())&#10;          setResult(null)&#10;          setCopied(false)&#10;        }}&#10;        onKeyDown={(e) =&gt; {&#10;          if (e.key === &#39;Enter&#39; &amp;&amp; !loading) handleVerify()&#10;        }}&#10;        placeholder={&#10;          identifierType === &#39;CIN&#39;&#10;            ? &#39;Enter 21-character CIN&#39;&#10;            : &#39;Enter LLPIN&#39;&#10;        }&#10;        maxLength={identifierType === &#39;CIN&#39; ? 21 : 8}&#10;      /&gt;&#10;&#10;      &lt;div className=&quot;input-hint&quot;&gt;&#10;        {identifierType === &#39;CIN&#39;&#10;          ? &#39;Example: L12345TN2020PLC123456&#39;&#10;          : &#39;Example: ACO-0771&#39;}&#10;      &lt;/div&gt;&#10;&#10;      &lt;button&#10;        className=&quot;verify-button&quot;&#10;        onClick={handleVerify}&#10;        disabled={loading}&#10;      &gt;&#10;        {loading ? &#39;Searching...&#39; : &#39;Verify Number →&#39;}&#10;      &lt;/button&gt;&#10;&#10;      {loading &amp;&amp; (&#10;        &lt;div className=&quot;result&quot;&gt;&#10;          Searching registration records. Please wait...&#10;        &lt;/div&gt;&#10;      )}&#10;&#10;      {result &amp;&amp; (&#10;        &lt;div className={result.valid ? &#39;result success&#39; : &#39;result error&#39;}&gt;&#10;&#10;          {!result.valid &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✕ Invalid Format&lt;/strong&gt;&#10;              &lt;p&gt;{result.error}&lt;/p&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {result.valid &amp;&amp; result.lookupError &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;⚠ Verification Service Error&lt;/strong&gt;&#10;              &lt;p&gt;{result.lookupError}&lt;/p&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {/* CIN RESULTS */}&#10;          {result.valid &amp;&amp; result.company &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✓ Company Found&lt;/strong&gt;&#10;&#10;              &lt;div className=&quot;result-details&quot;&gt;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Company Name:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CompanyName}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;CIN:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CIN}&#10;&#10;                  &lt;button&#10;                    type=&quot;button&quot;&#10;                    className=&quot;copy-button&quot;&#10;                    onClick={() =&gt; handleCopyIdentifier(result.company.CIN)}&#10;                  &gt;&#10;                    {copied ? &#39;✓ Copied!&#39; : &#39;Copy CIN&#39;}&#10;                  &lt;/button&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p className=&quot;status-row&quot;&gt;&#10;                  &lt;strong&gt;Company Status:&lt;/strong&gt;&#10;                  &lt;span className={`status-badge ${getStatusClass(result.company.CompanyStatus)}`}&gt;&#10;                    {displayValue(result.company.CompanyStatus)}&#10;                  &lt;/span&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Company Class:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyClass)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Category:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyCategory)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;ROC:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyROCcode)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registration Date:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyRegistrationdate_date)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Authorized Capital:&lt;/strong&gt;&#10;                  {&#39; &#39;}₹{formatCurrency(result.company.AuthorizedCapital)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Paid-up Capital:&lt;/strong&gt;&#10;                  {&#39; &#39;}₹{formatCurrency(result.company.PaidupCapital)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Listing Status:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.Listingstatus)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registered Address:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.Registered_Office_Address)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Industry:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyIndustrialClassification)}&#10;                &lt;/p&gt;&#10;              &lt;/div&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {/* LLP RESULTS */}&#10;          {result.valid &amp;&amp; result.llp &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✓ LLP Found&lt;/strong&gt;&#10;&#10;              &lt;div className=&quot;result-details&quot;&gt;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;LLP Name:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.llp.CompanyName}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;LLPIN:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.llp.LLPIN}&#10;&#10;                  &lt;button&#10;                    type=&quot;button&quot;&#10;                    className=&quot;copy-button&quot;&#10;                    onClick={() =&gt; handleCopyIdentifier(result.llp.LLPIN)}&#10;                  &gt;&#10;                    {copied ? &#39;✓ Copied!&#39; : &#39;Copy LLPIN&#39;}&#10;                  &lt;/button&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p className=&quot;status-row&quot;&gt;&#10;                  &lt;strong&gt;LLP Status:&lt;/strong&gt;&#10;                  &lt;span className={`status-badge ${getStatusClass(result.llp.CompanyStatus)}`}&gt;&#10;                    {displayValue(result.llp.CompanyStatus)}&#10;                  &lt;/span&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;ROC:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.CompanyROCcode)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registration Date:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.CompanyRegistrationdate_date)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registered Address:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.Registered_Office_Address)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Industry:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.CompanyIndustrialClassification)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;State:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.CompanyStateCode)}&#10;                &lt;/p&gt;&#10;              &lt;/div&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {/* NOT FOUND */}&#10;          {result.valid &amp;&amp;&#10;            result.databaseChecked &amp;&amp;&#10;            identifierType === &#39;CIN&#39; &amp;&amp;&#10;            !result.company &amp;&amp; (&#10;              &lt;&gt;&#10;                &lt;strong&gt;⚠ Company Not Found&lt;/strong&gt;&#10;                &lt;p&gt;&#10;                  This CIN has a valid format, but no matching company&#10;                  was found in our Tamil Nadu database.&#10;                &lt;/p&gt;&#10;              &lt;/&gt;&#10;            )}&#10;&#10;          {result.valid &amp;&amp;&#10;            result.databaseChecked &amp;&amp;&#10;            identifierType === &#39;LLPIN&#39; &amp;&amp;&#10;            !result.llp &amp;&amp; (&#10;              &lt;&gt;&#10;                &lt;strong&gt;⚠ LLP Not Found&lt;/strong&gt;&#10;                &lt;p&gt;&#10;                  This LLPIN has a valid format, but no matching LLP&#10;                  was found in our Tamil Nadu database.&#10;                &lt;/p&gt;&#10;              &lt;/&gt;&#10;            )}&#10;&#10;        &lt;/div&gt;&#10;      )}&#10;&#10;      &lt;p className=&quot;disclaimer&quot;&gt;&#10;        CIN and LLPIN verification searches our available Tamil Nadu&#10;        registration records. Results reflect the published dataset&#10;        and may not represent the latest live Ministry of Corporate&#10;        Affairs status.&#10;      &lt;/p&gt;&#10;    &lt;/section&gt;&#10;&#10;    &lt;section className=&quot;features&quot;&gt;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;01&lt;/span&gt;&#10;        &lt;h3&gt;CIN Verification&lt;/h3&gt;&#10;        &lt;p&gt;Check company identification numbers against our database.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;02&lt;/span&gt;&#10;        &lt;h3&gt;LLPIN Verification&lt;/h3&gt;&#10;        &lt;p&gt;Search actual Limited Liability Partnership registration records.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;03&lt;/span&gt;&#10;        &lt;h3&gt;Detailed Results&lt;/h3&gt;&#10;        &lt;p&gt;View registration details, registered address and status.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;    &lt;/section&gt;&#10;  &lt;/main&gt;&#10;&#10;  &lt;footer&gt;&#10;    &lt;p&gt;© 2026 FileSure. Company Identification Checker.&lt;/p&gt;&#10;  &lt;/footer&gt;&#10;&lt;/div&gt;&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  )<br>}</strong></p>&#10;<p style="margin:0 0 8px"><strong>export default App<br>sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

Great! I've checked your `App.jsx`. Everything else looks good. We only need to change the API URL from your local computer (`127.0.0.1:8000`) to the deployed Render backend.

Let's make this change in a clean way so the app works both locally and online.

### Step 27 – Update `src/App.jsx`

We'll use an environment variable called `VITE_API_URL`.

**1. Open `src/App.jsx` in VS Code.**

Find this section inside `handleVerify`:

```javascript
const endpoint = identifierType === 'CIN'
  ? `http://127.0.0.1:8000/api/search?cin=${encodeURIComponent(identifier.trim())}`
  : `http://127.0.0.1:8000/api/search-llp?llpin=${encodeURIComponent(identifier.trim())}`
```

**2. Replace it with:**

```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

const endpoint = identifierType === 'CIN'
  ? `${API_URL}/api/search?cin=${encodeURIComponent(identifier.trim())}`
  : `${API_URL}/api/search-llp?llpin=${encodeURIComponent(identifier.trim())}`
```

That's the only code change needed right now.

**3. Save the file** (`Cmd + S`).

Don't change anything else yet.

Tell me once you've saved it. Then we'll configure the frontend environment variable and deploy on Vercel. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>import { useState } from &#39;react&#39;<br>import { validateIdentifier } from &#39;./utils/identifierValidator&#39;<br>import &#39;./App.css&#39;</strong></p>&#10;<p style="margin:0 0 8px"><strong>function App {<br>  const [identifierType, setIdentifierType] = useState(&#39;CIN&#39;)<br>  const [identifier, setIdentifier] = useState(&#39;&#39;)<br>  const [result, setResult] = useState(null)<br>  const [loading, setLoading] = useState(false)<br>  const [copied, setCopied] = useState(false)</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const handleTypeChange = (type) =&gt; {<br>    setIdentifierType(type)<br>    setIdentifier(&#39;&#39;)<br>    setResult(null)<br>    setCopied(false)<br>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const handleVerify = async  =&gt; {<br>    const validation = validateIdentifier(identifier, identifierType)</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>setResult(null)&#10;setCopied(false)&#10;&#10;if (!validation.valid) {&#10;  setResult(validation)&#10;  return&#10;}&#10;&#10;setLoading(true)&#10;&#10;try {&#10;  const endpoint = identifierType === &#39;CIN&#39;&#10;    ? `http://127.0.0.1:8000/api/search?cin=${encodeURIComponent(identifier.trim())}`&#10;    : `http://127.0.0.1:8000/api/search-llp?llpin=${encodeURIComponent(identifier.trim())}`&#10;&#10;  const response = await fetch(endpoint)&#10;&#10;  if (!response.ok) {&#10;    throw new Error(&#39;Unable to connect to the verification service.&#39;)&#10;  }&#10;&#10;  const data = await response.json()&#10;&#10;  setResult({&#10;    ...validation,&#10;    databaseChecked: true,&#10;    company: identifierType === &#39;CIN&#39; &amp;&amp; data.found ? data.company : null,&#10;    llp: identifierType === &#39;LLPIN&#39; &amp;&amp; data.found ? data.llp : null&#10;  })&#10;&#10;} catch (error) {&#10;  setResult({&#10;    ...validation,&#10;    databaseChecked: false,&#10;    lookupError: error.message&#10;  })&#10;} finally {&#10;  setLoading(false)&#10;}&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const getStatusClass = (status) =&gt; {<br>    const normalizedStatus = status?.trim.toLowerCase</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>if (normalizedStatus === &#39;active&#39;) {&#10;  return &#39;status-active&#39;&#10;}&#10;&#10;if (normalizedStatus === &#39;strike off&#39;) {&#10;  return &#39;status-inactive&#39;&#10;}&#10;&#10;return &#39;status-other&#39;&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const formatCurrency = (amount) =&gt; {<br>    if (amount === null || amount === undefined || amount === &#39;&#39;) {<br>      return &#39;Not Available&#39;<br>    }</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>const number = Number(amount)&#10;&#10;if (!Number.isFinite(number)) {&#10;  return &#39;Not Available&#39;&#10;}&#10;&#10;return number.toLocaleString(&#39;en-IN&#39;)&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const displayValue = (value) =&gt; {<br>    return value === null || value === undefined || value === &#39;&#39;<br>      ? &#39;Not Available&#39;<br>      : value<br>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  const handleCopyIdentifier = async (value) =&gt; {<br>    try {<br>      await navigator.clipboard.writeText(value)<br>      setCopied(true)</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>  setTimeout(() =&gt; {&#10;    setCopied(false)&#10;  }, 2000)&#10;} catch {&#10;  setCopied(false)&#10;  alert(&#39;Unable to copy. Please copy the number manually.&#39;)&#10;}&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  }</strong></p>&#10;<p style="margin:0 0 8px"><strong>  return (<br>    &lt;div className=&quot;app&quot;&gt;<br>      &lt;header className=&quot;navbar&quot;&gt;<br>        &lt;div className=&quot;brand&quot;&gt;<br>          &lt;span className=&quot;brand-icon&quot;&gt;F&lt;/span&gt;<br>          &lt;span&gt;FileSure&lt;/span&gt;<br>        &lt;/div&gt;<br>        &lt;span className=&quot;nav-label&quot;&gt;CIN &amp; LLPIN Checker&lt;/span&gt;<br>      &lt;/header&gt;</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>  &lt;main className=&quot;main-content&quot;&gt;&#10;    &lt;section className=&quot;hero-section&quot;&gt;&#10;      &lt;span className=&quot;eyebrow&quot;&gt;COMPANY VERIFICATION TOOL&lt;/span&gt;&#10;      &lt;h1&gt;&#10;        Verify your company&#39;s&#10;        &lt;span&gt; identity.&lt;/span&gt;&#10;      &lt;/h1&gt;&#10;      &lt;p&gt;&#10;        Check your Company Identification Number or&#10;        Limited Liability Partnership Identification Number.&#10;      &lt;/p&gt;&#10;    &lt;/section&gt;&#10;&#10;    &lt;section className=&quot;checker-card&quot;&gt;&#10;      &lt;h2&gt;Registration Number Checker&lt;/h2&gt;&#10;      &lt;p className=&quot;card-description&quot;&gt;&#10;        Select your identification type and enter the number below.&#10;      &lt;/p&gt;&#10;&#10;      &lt;div className=&quot;type-selector&quot;&gt;&#10;        &lt;button&#10;          className={identifierType === &#39;CIN&#39; ? &#39;type-button active&#39; : &#39;type-button&#39;}&#10;          onClick={() =&gt; handleTypeChange(&#39;CIN&#39;)}&#10;        &gt;&#10;          CIN&#10;        &lt;/button&gt;&#10;&#10;        &lt;button&#10;          className={identifierType === &#39;LLPIN&#39; ? &#39;type-button active&#39; : &#39;type-button&#39;}&#10;          onClick={() =&gt; handleTypeChange(&#39;LLPIN&#39;)}&#10;        &gt;&#10;          LLPIN&#10;        &lt;/button&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;label htmlFor=&quot;identifier&quot;&gt;&#10;        {identifierType} Number&#10;      &lt;/label&gt;&#10;&#10;      &lt;input&#10;        id=&quot;identifier&quot;&#10;        type=&quot;text&quot;&#10;        value={identifier}&#10;        onChange={(e) =&gt; {&#10;          setIdentifier(e.target.value.toUpperCase())&#10;          setResult(null)&#10;          setCopied(false)&#10;        }}&#10;        onKeyDown={(e) =&gt; {&#10;          if (e.key === &#39;Enter&#39; &amp;&amp; !loading) handleVerify()&#10;        }}&#10;        placeholder={&#10;          identifierType === &#39;CIN&#39;&#10;            ? &#39;Enter 21-character CIN&#39;&#10;            : &#39;Enter LLPIN&#39;&#10;        }&#10;        maxLength={identifierType === &#39;CIN&#39; ? 21 : 8}&#10;      /&gt;&#10;&#10;      &lt;div className=&quot;input-hint&quot;&gt;&#10;        {identifierType === &#39;CIN&#39;&#10;          ? &#39;Example: L12345TN2020PLC123456&#39;&#10;          : &#39;Example: ACO-0771&#39;}&#10;      &lt;/div&gt;&#10;&#10;      &lt;button&#10;        className=&quot;verify-button&quot;&#10;        onClick={handleVerify}&#10;        disabled={loading}&#10;      &gt;&#10;        {loading ? &#39;Searching...&#39; : &#39;Verify Number →&#39;}&#10;      &lt;/button&gt;&#10;&#10;      {loading &amp;&amp; (&#10;        &lt;div className=&quot;result&quot;&gt;&#10;          Searching registration records. Please wait...&#10;        &lt;/div&gt;&#10;      )}&#10;&#10;      {result &amp;&amp; (&#10;        &lt;div className={result.valid ? &#39;result success&#39; : &#39;result error&#39;}&gt;&#10;&#10;          {!result.valid &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✕ Invalid Format&lt;/strong&gt;&#10;              &lt;p&gt;{result.error}&lt;/p&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {result.valid &amp;&amp; result.lookupError &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;⚠ Verification Service Error&lt;/strong&gt;&#10;              &lt;p&gt;{result.lookupError}&lt;/p&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {/* CIN RESULTS */}&#10;          {result.valid &amp;&amp; result.company &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✓ Company Found&lt;/strong&gt;&#10;&#10;              &lt;div className=&quot;result-details&quot;&gt;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Company Name:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CompanyName}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;CIN:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.company.CIN}&#10;&#10;                  &lt;button&#10;                    type=&quot;button&quot;&#10;                    className=&quot;copy-button&quot;&#10;                    onClick={() =&gt; handleCopyIdentifier(result.company.CIN)}&#10;                  &gt;&#10;                    {copied ? &#39;✓ Copied!&#39; : &#39;Copy CIN&#39;}&#10;                  &lt;/button&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p className=&quot;status-row&quot;&gt;&#10;                  &lt;strong&gt;Company Status:&lt;/strong&gt;&#10;                  &lt;span className={`status-badge ${getStatusClass(result.company.CompanyStatus)}`}&gt;&#10;                    {displayValue(result.company.CompanyStatus)}&#10;                  &lt;/span&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Company Class:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyClass)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Category:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyCategory)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;ROC:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyROCcode)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registration Date:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyRegistrationdate_date)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Authorized Capital:&lt;/strong&gt;&#10;                  {&#39; &#39;}₹{formatCurrency(result.company.AuthorizedCapital)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Paid-up Capital:&lt;/strong&gt;&#10;                  {&#39; &#39;}₹{formatCurrency(result.company.PaidupCapital)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Listing Status:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.Listingstatus)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registered Address:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.Registered_Office_Address)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Industry:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.company.CompanyIndustrialClassification)}&#10;                &lt;/p&gt;&#10;              &lt;/div&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {/* LLP RESULTS */}&#10;          {result.valid &amp;&amp; result.llp &amp;&amp; (&#10;            &lt;&gt;&#10;              &lt;strong&gt;✓ LLP Found&lt;/strong&gt;&#10;&#10;              &lt;div className=&quot;result-details&quot;&gt;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;LLP Name:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.llp.CompanyName}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;LLPIN:&lt;/strong&gt;&#10;                  {&#39; &#39;}{result.llp.LLPIN}&#10;&#10;                  &lt;button&#10;                    type=&quot;button&quot;&#10;                    className=&quot;copy-button&quot;&#10;                    onClick={() =&gt; handleCopyIdentifier(result.llp.LLPIN)}&#10;                  &gt;&#10;                    {copied ? &#39;✓ Copied!&#39; : &#39;Copy LLPIN&#39;}&#10;                  &lt;/button&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p className=&quot;status-row&quot;&gt;&#10;                  &lt;strong&gt;LLP Status:&lt;/strong&gt;&#10;                  &lt;span className={`status-badge ${getStatusClass(result.llp.CompanyStatus)}`}&gt;&#10;                    {displayValue(result.llp.CompanyStatus)}&#10;                  &lt;/span&gt;&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;ROC:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.CompanyROCcode)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registration Date:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.CompanyRegistrationdate_date)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Registered Address:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.Registered_Office_Address)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;Industry:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.CompanyIndustrialClassification)}&#10;                &lt;/p&gt;&#10;&#10;                &lt;p&gt;&#10;                  &lt;strong&gt;State:&lt;/strong&gt;&#10;                  {&#39; &#39;}{displayValue(result.llp.CompanyStateCode)}&#10;                &lt;/p&gt;&#10;              &lt;/div&gt;&#10;            &lt;/&gt;&#10;          )}&#10;&#10;          {/* NOT FOUND */}&#10;          {result.valid &amp;&amp;&#10;            result.databaseChecked &amp;&amp;&#10;            identifierType === &#39;CIN&#39; &amp;&amp;&#10;            !result.company &amp;&amp; (&#10;              &lt;&gt;&#10;                &lt;strong&gt;⚠ Company Not Found&lt;/strong&gt;&#10;                &lt;p&gt;&#10;                  This CIN has a valid format, but no matching company&#10;                  was found in our Tamil Nadu database.&#10;                &lt;/p&gt;&#10;              &lt;/&gt;&#10;            )}&#10;&#10;          {result.valid &amp;&amp;&#10;            result.databaseChecked &amp;&amp;&#10;            identifierType === &#39;LLPIN&#39; &amp;&amp;&#10;            !result.llp &amp;&amp; (&#10;              &lt;&gt;&#10;                &lt;strong&gt;⚠ LLP Not Found&lt;/strong&gt;&#10;                &lt;p&gt;&#10;                  This LLPIN has a valid format, but no matching LLP&#10;                  was found in our Tamil Nadu database.&#10;                &lt;/p&gt;&#10;              &lt;/&gt;&#10;            )}&#10;&#10;        &lt;/div&gt;&#10;      )}&#10;&#10;      &lt;p className=&quot;disclaimer&quot;&gt;&#10;        CIN and LLPIN verification searches our available Tamil Nadu&#10;        registration records. Results reflect the published dataset&#10;        and may not represent the latest live Ministry of Corporate&#10;        Affairs status.&#10;      &lt;/p&gt;&#10;    &lt;/section&gt;&#10;&#10;    &lt;section className=&quot;features&quot;&gt;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;01&lt;/span&gt;&#10;        &lt;h3&gt;CIN Verification&lt;/h3&gt;&#10;        &lt;p&gt;Check company identification numbers against our database.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;02&lt;/span&gt;&#10;        &lt;h3&gt;LLPIN Verification&lt;/h3&gt;&#10;        &lt;p&gt;Search actual Limited Liability Partnership registration records.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;&#10;      &lt;div className=&quot;feature&quot;&gt;&#10;        &lt;span&gt;03&lt;/span&gt;&#10;        &lt;h3&gt;Detailed Results&lt;/h3&gt;&#10;        &lt;p&gt;View registration details, registered address and status.&lt;/p&gt;&#10;      &lt;/div&gt;&#10;    &lt;/section&gt;&#10;  &lt;/main&gt;&#10;&#10;  &lt;footer&gt;&#10;    &lt;p&gt;© 2026 FileSure. Company Identification Checker.&lt;/p&gt;&#10;  &lt;/footer&gt;&#10;&lt;/div&gt;&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  )<br>}</strong></p>&#10;<p style="margin:0 0 8px"><strong>export default App</strong></p>&#10;<p style="margin:0 0 8px"><strong>replace and give me</strong></p></td></tr></tbody></table>

Sure! Replace your entire `src/App.jsx` file with the code below. I've kept all your existing features and UI unchanged, and updated only the API connection to support both local development and Render deployment.

<WritingBlock id="62841" variant="standard">import { useState } from 'react'
import { validateIdentifier } from './utils/identifierValidator'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

function App {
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

  const handleVerify = async  => {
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
        ? `${API_URL}/api/search?cin=${encodeURIComponent(identifier.trim())}`
        : `${API_URL}/api/search-llp?llpin=${encodeURIComponent(identifier.trim())}`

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
    const normalizedStatus = status?.trim.toLowerCase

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

export default App</WritingBlock>

### After replacing

1. Save using `Cmd + S`.
2. In Terminal, run:

```bash
npm run dev
```

3. Open `http://localhost:5173` and test one CIN and one LLPIN.

For now, don't push anything to GitHub yet. Tell me once the local tests work, and we'll move to Vercel deployment. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>4d865a6..64f5f2e  main -&gt; main<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker % npm run dev</strong></p>&#10;<blockquote>&#10;<p style="margin:0 0 8px"><strong><a href="mailto:filesure-cin-checker@0.0.0">filesure-cin-checker@0.0.0</a> dev<br>vite</strong></p>&#10;</blockquote>&#10;<p style="margin:0 0 8px"><strong>error when starting dev server:<br>  Plugin: vite:command-lock<br>  Error: Found another Vite dev process for this project at <a href="http://localhost:5173/">http://localhost:5173/</a> (PID 5873).<br>  Pass --bypass-lock to bypass this check.<br>      at scanCommandLocks (file:///Users/sribhumas/Desktop/filesure-cin-checker/node_modules/vite/dist/node/cli.js:751:9)<br>      at async Object.publish (file:///Users/sribhumas/Desktop/filesure-cin-checker/node_modules/vite/dist/node/cli.js:818:4)<br>      at async BasicMinimalPluginContext.configureServer (file:///Users/sribhumas/Desktop/filesure-cin-checker/node_modules/vite/dist/node/cli.js:862:3)<br>      at async applyMiddlewares (file:///Users/sribhumas/Desktop/filesure-cin-checker/node_modules/vite/dist/node/chunks/node.js:26939:84)<br>      at async _createServer (file:///Users/sribhumas/Desktop/filesure-cin-checker/node_modules/vite/dist/node/chunks/node.js:26851:3)<br>      at async CAC.&lt;anonymous&gt; (file:///Users/sribhumas/Desktop/filesure-cin-checker/node_modules/vite/dist/node/cli.js:975:18) {<br>    plugin: &#39;vite:command-lock&#39;,<br>    hook: &#39;configureServer&#39;<br>  }<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

No worries! 😊 This is not a code error.

It means your Vite frontend is **already running** on port `5173`. Another development server is active with PID `5873`.

### Step 28 – Open the existing frontend

1. Open your browser.
2. Visit: http://localhost:5173
3. Your existing FileSure application should appear.

Don't run `npm run dev` again, and don't use `--bypass-lock`.

**Now test these two sample numbers:**

- CIN: `U14107TN2006PLC058816`
- LLPIN: `ACO-0771`

Both should return their registration details.

Tell me whether both searches work. Then we'll proceed to Vercel deployment! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>done</strong></p></td></tr></tbody></table>

Yesss! 🎉 Both local tests completed!

### Step 29 – Push the updated frontend code to GitHub

Before deploying on Vercel, let's save our API connection changes to GitHub.

Open a **new Terminal tab** and run these commands one by one:

```bash
cd ~/Desktop/filesure-cin-checker
```

```bash
git add src/App.jsx
```

```bash
git commit -m "Connect frontend to deployed backend API"
```

```bash
git push
```

Once the push succeeds, send me the output.

Next, we'll deploy the frontend using **Vercel** and get your public FileSure website link! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>e-cin-checker % git push<br>Enumerating objects: 7, done.<br>Counting objects: 100% (7/7), done.<br>Delta compression using up to 8 threads<br>Compressing objects: 100% (4/4), done.<br>Writing objects: 100% (4/4), 452 bytes | 452.00 KiB/s, done.<br>Total 4 (delta 3), reused 0 (delta 0), pack-reused 0<br>remote: Resolving deltas: 100% (3/3), completed with 3 local objects.<br>To <a href="https://github.com/SriBhuma/filesure-cin-llpin-checker.git">https://github.com/SriBhuma/filesure-cin-llpin-checker.git</a><br>   64f5f2e..bec1e39  main -&gt; main<br>(.venv) sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

Excellent! 🎉 Your updated frontend code is now safely pushed to GitHub.

<badge color="success">GitHub updated successfully</badge>

### Step 30 – Deploy frontend on Vercel

Now we'll make FileSure accessible to everyone through a public website link.

**1. Open Vercel**

[Open Vercel – New Project](https://vercel.com/new)

**2. Sign in using GitHub.**

**3. Import your repository**

Select:

`SriBhuma / filesure-cin-llpin-checker`

Click **Import**.

**4. Configure the project**

Use these settings:

| Setting | Value |
|---|---|
| Project Name | `filesure-cin-llpin-checker` |
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

**5. Add Environment Variable**

Under Environment Variables, enter:

| Field | Value |
|---|---|
| Name | `VITE_API_URL` |
| Value | `https://filesure-backend-h71u.onrender.com` |

This connects your website to the deployed backend.

**6. Click Deploy.**

Wait for Vercel to finish building.

Send me the deployment result or your Vercel URL. We'll then connect the frontend to Render using the CORS setting and test the live website. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>what abt Application Preset</strong></p></td></tr></tbody></table>

Select **Vite** for the Application Preset.

Your Vercel configuration should be:

- **Application Preset:** Vite
- **Root Directory:** `./`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install` (default)

Keep the `VITE_API_URL` environment variable as:

`https://filesure-backend-h71u.onrender.com`

Then click **Deploy**. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>done</strong></p></td></tr></tbody></table>

Yesss!! 🎉 Your frontend deployment should now be underway.

### Step 31 – Get your live website URL

On Vercel:

1. Open your project dashboard.
2. Go to **Deployments**.
3. Check whether the latest deployment shows **Ready**.
4. Open the deployment and click **Visit**.

You should get a public URL similar to:

`https://filesure-cin-llpin-checker.vercel.app`

**Send me your actual Vercel URL.**

Next, we'll:
- Configure Render CORS to allow your Vercel website.
- Test CIN and LLPIN searches on the public website.
- Confirm that FileSure works without signing in.

We're almost there! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong><a href="https://filesure-cin-llpin-checker-azure.vercel.app">https://filesure-cin-llpin-checker-azure.vercel.app</a></strong></p></td></tr></tbody></table>

YASSSS!! 🎉❤️ Your FileSure frontend is now publicly deployed!

<badge color="success">Frontend deployed successfully</badge>

**Your live project**

**FileSure – CIN & LLPIN Checker**
[Open FileSure Website](https://filesure-cin-llpin-checker-azure.vercel.app)

---

**Backend (Render)**

[Open Backend API](https://filesure-backend-h71u.onrender.com)
<badge color="success">Running</badge>

### Step 32 – Connect Vercel with Render (CORS)

One final backend configuration is needed so your frontend is allowed to communicate with Render.

1. Open your [Render Dashboard](https://dashboard.render.com/).
2. Select `filesure-backend`.
3. Open **Environment**.
4. Add a new environment variable:

| Field | Value |
|---|---|
| Key | `FRONTEND_URL` |
| Value | `https://filesure-cin-llpin-checker-azure.vercel.app` |

5. Click **Save Changes**.

Render may automatically redeploy your backend.

**Do this step and tell me once it's saved.**

Then we'll test the actual public website with CIN and LLPIN searches! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>can&#39;t add new enviranment</strong></p></td></tr></tbody></table>

No problem! ❤️ We can fix this.

First, open your **Render Dashboard → filesure-backend → Environment**.

Look for the **Environment Variables** section.

Try clicking **Add Environment Variable** (sometimes shown as `+ Add`).

Enter:

- **Key:** `FRONTEND_URL`
- **Value:** `https://filesure-cin-llpin-checker-azure.vercel.app`

If you still cannot add it, tell me what happens:

1. Is the Add button missing?
2. Is the button disabled?
3. Are you getting an error?

You can also send me a screenshot of the Render Environment page. I'll guide you based on what you're seeing. We won't change any code unnecessarily. 😊

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><h1>Add a new environment</h1>&#10;<p style="margin:0 0 8px"><strong><a href="https://render.com/docs/projects">Environments</a> help you organize the deployments of your application.</strong></p>&#10;<p style="margin:0 0 8px"><strong><strong>Environment name</strong></strong></p>&#10;<p style="margin:0 0 8px"><strong>Block cross-environment connections</strong></p>&#10;<p style="margin:0 0 8px"><strong>PRO</strong></p>&#10;<p style="margin:0 0 8px"><strong>Prevent private network traffic from crossing the environment boundary.</strong></p></td></tr></tbody></table>

Ahh, you're on the **Create Environment** page, not the Environment Variables section. 😊

We don't need to create a new environment. That's a different Render feature (and the option shown is for Pro).

### Do this instead:

1. Go back to your Render Dashboard.
2. Open **filesure-backend** (your existing Web Service).
3. In the left sidebar, select **Environment**.
4. Look for **Environment Variables**.
5. Click **Add Environment Variable**.

Enter:

| Field | Value |
|---|---|
| Key | `FRONTEND_URL` |
| Value | `https://filesure-cin-llpin-checker-azure.vercel.app` |

Don't create a new environment.

**Try this and tell me what page opens when you click `filesure-backend` → Environment.**

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Available at your primary URL <a href="https://filesure-backend-h71u.onrender.com">https://filesure-backend-h71u.onrender.com</a></strong></p></td></tr></tbody></table>

Great! ❤️ That message means your Render backend has redeployed and is available again.

Now let's test the frontend before making any more changes.

### Step 33 – Test your live FileSure website

Open:

[https://filesure-cin-llpin-checker-azure.vercel.app](https://filesure-cin-llpin-checker-azure.vercel.app)

Try these two searches:

**Test 1 – CIN**
`U14107TN2006PLC058816`

Expected company: SRI SUBRAMANYA MINES & MINERALS LIMITED.

**Test 2 – LLPIN**
`ACO-0771`

Expected LLP: SKSSLM VANIGAKANAKU SERVICES LLP.

Tell me what happens:

- Do both searches display the registration details?
- Or do you see a **Verification Service Error**?

Let's confirm the live application works before moving to the README and final submission requirements. 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>yup it works</strong></p></td></tr></tbody></table>

YASSSS!!! 🎉❤️ WE DID IT!

Your **FileSure – CIN & LLPIN Checker** is officially live on the internet!

<badge color="success" size="lg">Deployment successful</badge>

**Frontend – Live Website**

    <title size="lg"><Link url="https://filesure-cin-llpin-checker-azure.vercel.app" title="Open FileSure"/></title>

---

**Backend – Render API**

    <Link url="https://filesure-backend-h71u.onrender.com" title="Open Backend API"/>

---

**Source Code – GitHub**

    <Link url="https://github.com/SriBhuma/filesure-cin-llpin-checker" title="View GitHub Repository"/>

### What we've completed

- [x] CIN validation and lookup
- [x] LLPIN validation and lookup
- [x] Tamil Nadu company database integration
- [x] FastAPI backend deployment on Render
- [x] React frontend deployment on Vercel
- [x] GitHub repository and code push
- [x] Live CIN search tested
- [x] Live LLPIN search tested

### What's remaining for submission?

1. Improve the GitHub README with project details and live links.
2. Save the actual AI conversations as unedited Markdown files inside `ai-chats/`.
3. Create share links for the conversations.
4. Record the 5–10 minute project demonstration video.

**Next, let's work on the README.** We'll make your GitHub repository look professional and ready for evaluation. 🚀

---

If you want, I can:

- Agregar verificación de entrada en tiempo real
- Implementar manejo de errores más detallado
- Añadir funcionalidad para limpiar resultados
