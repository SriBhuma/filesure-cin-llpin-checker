# Continue Coding

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>ok lets continue with coding</strong></p></td></tr></tbody></table>

Let's continue building **CIN Checker**! 🚀

Our project is located at:

```bash
~/Desktop/filesure-cin-checker
```

We have already:
- Created the React + Vite project.
- Installed the dependencies.
- Identified the CIN and LLPIN validation patterns.
- Started planning the validation interface.

**First, let's get the project open in VS Code.**

Open Terminal and run:

```bash
cd ~/Desktop/filesure-cin-checker
code .
```

Once the project opens, tell me. We'll continue step by step, with complete code for each file. No skipping steps!

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>ok lets continue</strong></p></td></tr></tbody></table>

Great! Let's continue with CIN Checker.

First, open your Terminal and run:

```bash
cd ~/Desktop/filesure-cin-checker
code .
```

**One small thing:** Previously, your Mac showed `zsh: command not found: code`.

If that happens again, simply open VS Code manually → **File → Open Folder** → select `filesure-cin-checker`.

Once the project is open, send me a screenshot of your VS Code Explorer (left-side file list).

We'll continue from the existing code, one step at a time. I'll provide complete replacement code whenever we modify a file.

<MemoryCite />

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>next</strong></p></td></tr></tbody></table>

Perfect! Let's start coding. 🚀

### Step 1 – Check the project structure

Open the VS Code terminal (`Control + ~`) and run:

```bash
pwd
```

Then:

```bash
ls
```

You should see something similar to:

```text
filesure-cin-checker/
├── node_modules/
├── public/
├── src/
├── index.html
├── package.json
└── vite.config.js
```

### Step 2

Now run:

```bash
ls src
```

**Send me the output or a screenshot.**

We'll use your existing project files and build the FileSure CIN Checker interface without disturbing the existing setup.

One step at a time! <MemoryCite />

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>sribhumas@SriBhumas-MacBook-Air filesure-cin-checker % cd ~/Desktop/filesure-cin-checker<br>code .<br>sribhumas@SriBhumas-MacBook-Air filesure-cin-checker % ls<br>README.md               node_modules            public<br>eslint.config.js        package-lock.json       src<br>index.html              package.json            vite.config.js<br>sribhumas@SriBhumas-MacBook-Air filesure-cin-checker % ls src<br>App.css         App.jsx         assets          index.css       main.jsx<br>sribhumas@SriBhumas-MacBook-Air filesure-cin-checker %</strong></p></td></tr></tbody></table>

Perfect! Your project structure is correct. Everything is in place. ✅

### Step 2 – Start the development server

In your VS Code terminal, run:

```bash
npm run dev
```

You should get an output similar to:

```text
VITE ready
Local: http://localhost:5173/
```

Open **http://localhost:5173/** in your browser.

### Step 3 – Check the current interface

Send me a screenshot of what appears in your browser.

Next, we'll start developing the CIN Checker interface using React, keeping the code clean and organized.

We'll build it step by step!

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong><img style="max-width:100%;height:auto;border-radius:8px" src="#image-non-recuperee" alt="image"></strong></p>&#10;<p style="margin:0 0 8px"><strong><img style="max-width:100%;height:auto;border-radius:8px" src="images/img-002.png" alt="Screenshot 2026-12-30 at 8.37.58 AM.png"></strong></p></td></tr></tbody></table>

Great! 🎉 Your React + Vite application is running successfully.

The screenshot shows the **default Vite starter page**. Now we'll replace it with our actual CIN Checker application.

### Step 3 – Open App.jsx

In VS Code:

1. Open the `src` folder.
2. Click `App.jsx`.
3. Select all the existing code.
4. Copy and send me the existing code here.

**Why?** I want to check the existing structure before replacing it, so we don't accidentally remove anything important.

Our next development target is:

**FileSure – CIN Checker**
- Clean, professional interface.
- Company Identification Number (CIN) input.
- CIN format validation.
- Limited Liability Partnership Identification Number (LLPIN) validation.
- Clear validation results.

Let's build it! 🚀

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>import { useState } from &#39;react&#39;<br>import heroImg from &#39;./assets/hero.png&#39;<br>import reactLogo from &#39;./assets/react.svg&#39;<br>import viteLogo from &#39;./assets/vite.svg&#39;<br>import &#39;./App.css&#39;</strong></p>&#10;<p style="margin:0 0 8px"><strong>function App {<br>  const [count, setCount] = useState(0)</strong></p>&#10;<p style="margin:0 0 8px"><strong>  return (<br>    &lt;&gt;<br>      &lt;section id=&quot;center&quot;&gt;<br>        &lt;div className=&quot;hero&quot;&gt;<br>          &lt;img src={heroImg} className=&quot;base&quot; width=&quot;170&quot; height=&quot;179&quot; alt=&quot;&quot; /&gt;<br>          &lt;img src={reactLogo} className=&quot;framework&quot; alt=&quot;React logo&quot; /&gt;<br>          &lt;img src={viteLogo} className=&quot;vite&quot; alt=&quot;Vite logo&quot; /&gt;<br>        &lt;/div&gt;<br>        &lt;div&gt;<br>          &lt;h1&gt;Get started&lt;/h1&gt;<br>          &lt;p&gt;<br>            Edit &lt;code&gt;src/App.jsx&lt;/code&gt; and save to test &lt;code&gt;HMR&lt;/code&gt;<br>          &lt;/p&gt;<br>        &lt;/div&gt;<br>        &lt;button<br>          type=&quot;button&quot;<br>          className=&quot;counter&quot;<br>          onClick={ =&gt; setCount((count) =&gt; count + 1)}<br>        &gt;<br>          Count is {count}<br>        &lt;/button&gt;<br>      &lt;/section&gt;</strong></p>&#10;<pre style="margin:0 0 8px;white-space:pre-wrap"><code>  &lt;div className=&quot;ticks&quot;&gt;&lt;/div&gt;&#10;&#10;  &lt;section id=&quot;next-steps&quot;&gt;&#10;    &lt;div id=&quot;docs&quot;&gt;&#10;      &lt;svg className=&quot;icon&quot; role=&quot;presentation&quot; aria-hidden=&quot;true&quot;&gt;&#10;        &lt;use href=&quot;/icons.svg#documentation-icon&quot;&gt;&lt;/use&gt;&#10;      &lt;/svg&gt;&#10;      &lt;h2&gt;Documentation&lt;/h2&gt;&#10;      &lt;p&gt;Your questions, answered&lt;/p&gt;&#10;      &lt;ul&gt;&#10;        &lt;li&gt;&#10;          &lt;a href=&quot;https://vite.dev/&quot; target=&quot;_blank&quot;&gt;&#10;            &lt;img className=&quot;logo&quot; src={viteLogo} alt=&quot;&quot; /&gt;&#10;            Explore Vite&#10;          &lt;/a&gt;&#10;        &lt;/li&gt;&#10;        &lt;li&gt;&#10;          &lt;a href=&quot;https://react.dev/&quot; target=&quot;_blank&quot;&gt;&#10;            &lt;img className=&quot;button-icon&quot; src={reactLogo} alt=&quot;&quot; /&gt;&#10;            Learn more&#10;          &lt;/a&gt;&#10;        &lt;/li&gt;&#10;      &lt;/ul&gt;&#10;    &lt;/div&gt;&#10;    &lt;div id=&quot;social&quot;&gt;&#10;      &lt;svg className=&quot;icon&quot; role=&quot;presentation&quot; aria-hidden=&quot;true&quot;&gt;&#10;        &lt;use href=&quot;/icons.svg#social-icon&quot;&gt;&lt;/use&gt;&#10;      &lt;/svg&gt;&#10;      &lt;h2&gt;Connect with us&lt;/h2&gt;&#10;      &lt;p&gt;Join the Vite community&lt;/p&gt;&#10;      &lt;ul&gt;&#10;        &lt;li&gt;&#10;          &lt;a href=&quot;https://github.com/vitejs/vite&quot; target=&quot;_blank&quot;&gt;&#10;            &lt;svg&#10;              className=&quot;button-icon&quot;&#10;              role=&quot;presentation&quot;&#10;              aria-hidden=&quot;true&quot;&#10;            &gt;&#10;              &lt;use href=&quot;/icons.svg#github-icon&quot;&gt;&lt;/use&gt;&#10;            &lt;/svg&gt;&#10;            GitHub&#10;          &lt;/a&gt;&#10;        &lt;/li&gt;&#10;        &lt;li&gt;&#10;          &lt;a href=&quot;https://chat.vite.dev/&quot; target=&quot;_blank&quot;&gt;&#10;            &lt;svg&#10;              className=&quot;button-icon&quot;&#10;              role=&quot;presentation&quot;&#10;              aria-hidden=&quot;true&quot;&#10;            &gt;&#10;              &lt;use href=&quot;/icons.svg#discord-icon&quot;&gt;&lt;/use&gt;&#10;            &lt;/svg&gt;&#10;            Discord&#10;          &lt;/a&gt;&#10;        &lt;/li&gt;&#10;        &lt;li&gt;&#10;          &lt;a href=&quot;https://x.com/vite_js&quot; target=&quot;_blank&quot;&gt;&#10;            &lt;svg&#10;              className=&quot;button-icon&quot;&#10;              role=&quot;presentation&quot;&#10;              aria-hidden=&quot;true&quot;&#10;            &gt;&#10;              &lt;use href=&quot;/icons.svg#x-icon&quot;&gt;&lt;/use&gt;&#10;            &lt;/svg&gt;&#10;            X.com&#10;          &lt;/a&gt;&#10;        &lt;/li&gt;&#10;        &lt;li&gt;&#10;          &lt;a href=&quot;https://bsky.app/profile/vite.dev&quot; target=&quot;_blank&quot;&gt;&#10;            &lt;svg&#10;              className=&quot;button-icon&quot;&#10;              role=&quot;presentation&quot;&#10;              aria-hidden=&quot;true&quot;&#10;            &gt;&#10;              &lt;use href=&quot;/icons.svg#bluesky-icon&quot;&gt;&lt;/use&gt;&#10;            &lt;/svg&gt;&#10;            Bluesky&#10;          &lt;/a&gt;&#10;        &lt;/li&gt;&#10;      &lt;/ul&gt;&#10;    &lt;/div&gt;&#10;  &lt;/section&gt;&#10;&#10;  &lt;div className=&quot;ticks&quot;&gt;&lt;/div&gt;&#10;  &lt;section id=&quot;spacer&quot;&gt;&lt;/section&gt;&#10;&lt;/&gt;&#10;</code></pre>&#10;<p style="margin:0 0 8px"><strong>  )<br>}</strong></p>&#10;<p style="margin:0 0 8px"><strong>export default App</strong></p></td></tr></tbody></table>

Excellent! This is still the default Vite code. Now we'll replace it with our actual **FileSure CIN Checker** application.

### Step 4 – Replace `src/App.jsx`

Open `App.jsx`, select all (`Cmd + A`) and replace it with the following complete code.

```jsx
import { useState } from 'react'
import './App.css'

function App() {
  const [identifierType, setIdentifierType] = useState('CIN')
  const [identifier, setIdentifier] = useState('')
  const [result, setResult] = useState(null)

  const validateIdentifier = () => {
    const value = identifier.trim().toUpperCase()

    if (!value) {
      setResult({
        valid: false,
        message: 'Please enter a registration number.'
      })
      return
    }

    const cinPattern = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/
    const llpinPattern = /^[A-Z]{3}-?\d{4}$/

    const valid =
      identifierType === 'CIN'
        ? cinPattern.test(value)
        : llpinPattern.test(value)

    setResult({
      valid,
      message: valid
        ? `${identifierType} format is valid!`
        : `Invalid ${identifierType} format. Please check the number.`
    })
  }

  const handleTypeChange = (type) => {
    setIdentifierType(type)
    setIdentifier('')
    setResult(null)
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
            Check the format of your Company Identification
            Number or Limited Liability Partnership Identification Number.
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
              ? 'Example format: L12345TN2020PLC123456'
              : 'Example format: ABC-1234'}
          </div>

          <button className="verify-button" onClick={validateIdentifier}>
            Verify Number →
          </button>

          {result && (
            <div className={result.valid ? 'result success' : 'result error'}>
              <strong>
                {result.valid ? '✓ Valid Format' : '✕ Invalid Format'}
              </strong>
              <p>{result.message}</p>
            </div>
          )}

          <p className="disclaimer">
            Note: This tool currently checks the number format only.
            It does not confirm registration with the Ministry of Corporate Affairs.
          </p>
        </section>

        <section className="features">
          <div className="feature">
            <span>01</span>
            <h3>CIN Validation</h3>
            <p>Check the 21-character Company Identification Number format.</p>
          </div>

          <div className="feature">
            <span>02</span>
            <h3>LLPIN Validation</h3>
            <p>Check the Limited Liability Partnership Identification Number format.</p>
          </div>

          <div className="feature">
            <span>03</span>
            <h3>Instant Results</h3>
            <p>Receive immediate feedback on the entered number's format.</p>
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

### Step 5 – Save the file

Press:

`Cmd + S`

Don't change anything else yet.

**Next:** We'll completely replace `App.css` to give FileSure a professional, modern interface with a clean layout, attractive colors, responsive design and polished input fields.

Tell me once `App.jsx` is saved.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>done next</strong></p></td></tr></tbody></table>

Great! 🚀 Now let's style FileSure.

### Step 6 – Replace `src/App.css`

Open `src/App.css`, press `Cmd + A`, and replace everything with this code.

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  background: #f7f8fc;
  color: #172033;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* NAVBAR */

.navbar {
  height: 76px;
  padding: 0 9%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  border-bottom: 1px solid #e8eaf0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 23px;
  font-weight: 800;
  color: #18223a;
}

.brand-icon {
  width: 37px;
  height: 37px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #5945db;
  color: white;
  font-size: 22px;
}

.nav-label {
  color: #68738a;
  font-size: 14px;
  font-weight: 500;
}

/* MAIN */

.main-content {
  width: 100%;
  max-width: 1100px;
  margin: auto;
  padding: 65px 25px 75px;
}

/* HERO */

.hero-section {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 42px;
}

.eyebrow {
  display: inline-block;
  color: #5945db;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 20px;
}

.hero-section h1 {
  font-size: 46px;
  line-height: 1.2;
  letter-spacing: -1.8px;
  font-weight: 800;
  margin-bottom: 18px;
}

.hero-section h1 span {
  color: #5945db;
}

.hero-section p {
  color: #778197;
  font-size: 16px;
  line-height: 1.8;
}

/* CHECKER CARD */

.checker-card {
  background: #ffffff;
  border: 1px solid #e8eaf1;
  border-radius: 18px;
  max-width: 650px;
  padding: 35px;
  margin: 0 auto;
  box-shadow: 0 12px 40px rgba(27, 37, 70, 0.06);
}

.checker-card h2 {
  font-size: 22px;
  margin-bottom: 10px;
}

.card-description {
  color: #8590a3;
  font-size: 14px;
  margin-bottom: 25px;
  line-height: 1.6;
}

/* TYPE SELECTOR */

.type-selector {
  display: flex;
  gap: 10px;
  padding: 5px;
  background: #f3f3fa;
  border-radius: 10px;
  margin-bottom: 25px;
}

.type-button {
  flex: 1;
  border: none;
  padding: 12px;
  border-radius: 8px;
  background: transparent;
  color: #68738a;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.type-button.active {
  background: #ffffff;
  color: #5945db;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
}

/* INPUT */

.checker-card label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 10px;
}

.checker-card input {
  width: 100%;
  height: 52px;
  border: 1px solid #dce0eb;
  border-radius: 9px;
  padding: 0 15px;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  transition: 0.2s;
}

.checker-card input:focus {
  border-color: #5945db;
  box-shadow: 0 0 0 3px rgba(89, 69, 219, 0.1);
}

.checker-card input::placeholder {
  color: #a6adbb;
}

.input-hint {
  font-size: 12px;
  color: #929bad;
  margin-top: 9px;
}

/* VERIFY BUTTON */

.verify-button {
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 9px;
  margin-top: 25px;
  background: #5945db;
  color: white;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.verify-button:hover {
  background: #4532bd;
  transform: translateY(-1px);
}

/* RESULTS */

.result {
  margin-top: 20px;
  padding: 16px;
  border-radius: 9px;
  font-size: 14px;
}

.result p {
  margin-top: 6px;
  line-height: 1.5;
}

.success {
  background: #eaf8ef;
  color: #19723b;
  border: 1px solid #c8eed5;
}

.error {
  background: #fff0f0;
  color: #c03939;
  border: 1px solid #f5d0d0;
}

.disclaimer {
  margin-top: 25px;
  font-size: 11px;
  line-height: 1.7;
  color: #929bad;
}

/* FEATURES */

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 65px;
}

.feature {
  background: #ffffff;
  border: 1px solid #e9ebf2;
  border-radius: 13px;
  padding: 23px;
}

.feature span {
  color: #5945db;
  font-size: 12px;
  font-weight: 700;
}

.feature h3 {
  font-size: 16px;
  margin: 13px 0 9px;
}

.feature p {
  color: #8590a3;
  font-size: 13px;
  line-height: 1.7;
}

/* FOOTER */

footer {
  text-align: center;
  padding: 25px;
  border-top: 1px solid #e8eaf0;
  color: #929bad;
  font-size: 12px;
  background: #ffffff;
}

/* RESPONSIVE */

@media (max-width: 650px) {
  .navbar {
    padding: 0 20px;
    height: 65px;
  }

  .nav-label {
    font-size: 11px;
  }

  .main-content {
    padding: 45px 18px;
  }

  .hero-section h1 {
    font-size: 34px;
  }

  .checker-card {
    padding: 23px;
  }

  .features {
    grid-template-columns: 1fr;
    margin-top: 40px;
  }
}
```

### Step 7 – Save and check

1. Press `Cmd + S`.
2. Open or refresh `http://localhost:5173/`.
3. Check the new FileSure interface.

<badge color="success">Expected result</badge>

You should now see:
- FileSure branding.
- A professional heading.
- CIN / LLPIN selection.
- Registration number input.
- Purple Verify Number button.
- Three feature cards.

**Send me a screenshot after saving.** Then we'll test CIN and LLPIN validation and improve the functionality.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>yes dobe</strong></p></td></tr></tbody></table>

Awesome! 🎉 Our FileSure interface is ready.

### Step 8 – Test the validation

Before moving forward, let's check whether the validation works.

**Test 1: CIN**

Enter:
```text
L12345TN2020PLC123456
```

Click **Verify Number**.

Expected: <badge color="success">Valid Format</badge>

**Test 2: Invalid CIN**

Enter:
```text
ABC123
```

Expected: <badge color="danger">Invalid Format</badge>

**Test 3: LLPIN**

Select LLPIN and enter:
```text
ABC-1234
```

Expected: <badge color="success">Valid Format</badge>

Note: These tests check the format only, not actual company registration.

**Tell me whether all three tests work.** Next, we'll work on actual company verification and retrieving company details rather than just checking the number format.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>all done</strong></p></td></tr></tbody></table>

Excellent! 🎉 All three validation tests are working.

Now we'll move from a basic interface to the actual **FileSure CIN Checker** functionality.

According to our project requirements, the application should eventually support:

1. CIN and LLPIN validation.
2. Multiple registration numbers (one per line).
3. Exact validation errors.
4. Entity type and listed/unlisted status.
5. State and incorporation year.
6. Company type.
7. Results table with copy and CSV download.

We'll build the validation engine separately from the React interface so the project stays organized.

## Step 9 – Create the validation engine

First, in VS Code:

1. Open `src`.
2. Create a new folder named `utils`.
3. Inside `utils`, create a file named `identifierValidator.js`.

Your structure should look like this:

```text
src/
├── assets/
├── utils/
│   └── identifierValidator.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

### Step 10 – Add the validation code

Paste this complete code into `identifierValidator.js`.

```javascript
const STATE_CODES = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CG: 'Chhattisgarh',
  DD: 'Dadra and Nagar Haveli and Daman and Diu',
  DL: 'Delhi',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu and Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OD: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TN: 'Tamil Nadu',
  TS: 'Telangana',
  TR: 'Tripura',
  UP: 'Uttar Pradesh',
  UT: 'Uttarakhand',
  WB: 'West Bengal'
}

const COMPANY_TYPES = {
  PLC: 'Public Limited Company',
  PTC: 'Private Limited Company',
  OPC: 'One Person Company',
  NPL: 'Not-for-Profit Company'
}

export function validateCIN(input) {
  const value = input.trim().toUpperCase()

  if (!value) {
    return {
      valid: false,
      error: 'CIN cannot be empty.'
    }
  }

  if (value.length !== 21) {
    return {
      valid: false,
      error: `Invalid length: CIN must contain exactly 21 characters. Received ${value.length}.`
    }
  }

  const pattern = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/
  const match = value.match(pattern)

  if (!match) {
    return {
      valid: false,
      error: 'Invalid CIN structure. Expected format: L/U + 5 digits + 2 state letters + 4 year digits + 3 company type letters + 6 registration digits.'
    }
  }

  const [, listingStatus, industryCode, stateCode, year, companyCode, registrationNumber] = match

  if (!STATE_CODES[stateCode]) {
    return {
      valid: false,
      error: `Invalid state code: ${stateCode}.`
    }
  }

  const incorporationYear = Number(year)
  const currentYear = new Date().getFullYear()

  if (incorporationYear < 1900 || incorporationYear > currentYear) {
    return {
      valid: false,
      error: `Invalid incorporation year: ${year}.`
    }
  }

  return {
    valid: true,
    identifier: value,
    entityType: 'Company',
    listingStatus: listingStatus === 'L' ? 'Listed' : 'Unlisted',
    industryCode,
    stateCode,
    state: STATE_CODES[stateCode],
    incorporationYear,
    companyCode,
    companyType: COMPANY_TYPES[companyCode] || 'Other / Unclassified Company Type',
    registrationNumber
  }
}

export function validateLLPIN(input) {
  const value = input.trim().toUpperCase()

  if (!value) {
    return {
      valid: false,
      error: 'LLPIN cannot be empty.'
    }
  }

  if (value.length !== 7 && value.length !== 8) {
    return {
      valid: false,
      error: 'Invalid LLPIN length. Expected 7 characters, with an optional hyphen.'
    }
  }

  const pattern = /^([A-Z]{3})-?(\d{4})$/
  const match = value.match(pattern)

  if (!match) {
    return {
      valid: false,
      error: 'Invalid LLPIN structure. Expected 3 letters followed by 4 digits.'
    }
  }

  return {
    valid: true,
    identifier: value,
    entityType: 'Limited Liability Partnership',
    registrationCode: match[1],
    registrationNumber: match[2]
  }
}

export function validateIdentifier(input, type) {
  if (type === 'CIN') {
    return validateCIN(input)
  }

  if (type === 'LLPIN') {
    return validateLLPIN(input)
  }

  return {
    valid: false,
    error: 'Unsupported identification type.'
  }
}
```

### Step 11 – Save and confirm

Press `Cmd + S`.

Don't modify `App.jsx` yet. We'll connect the new validation engine to the interface in the next step.

<badge color="success">Milestone</badge> We now have separate validation functions, state-code decoding, incorporation-year checking and company-type classification.

**Tell me once `identifierValidator.js` is created and saved.**

One important distinction: structural validation does not prove that a company is registered or active with the Ministry of Corporate Affairs. We'll handle actual registry verification separately.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>done.. next</strong></p></td></tr></tbody></table>

Great! ✅ Now we have a separate validation engine.

## Step 12 – Connect the validation engine to the interface

We'll update `App.jsx` to use our new `identifierValidator.js`.

This will give us:
- More detailed validation results.
- State identification.
- Incorporation year extraction.
- Company type identification.
- Better error messages.

Open `src/App.jsx`, select all (`Cmd + A`) and replace it with the following code.

```jsx
import { useState } from 'react'
import { validateIdentifier } from './utils/identifierValidator'
import './App.css'

function App() {
  const [identifierType, setIdentifierType] = useState('CIN')
  const [identifier, setIdentifier] = useState('')
  const [result, setResult] = useState(null)

  const handleTypeChange = (type) => {
    setIdentifierType(type)
    setIdentifier('')
    setResult(null)
  }

  const handleVerify = () => {
    const validation = validateIdentifier(identifier, identifierType)
    setResult(validation)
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
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleVerify()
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
              : 'Example: ABC-1234'}
          </div>

          <button className="verify-button" onClick={handleVerify}>
            Verify Number →
          </button>

          {result && (
            <div className={result.valid ? 'result success' : 'result error'}>
              <strong>
                {result.valid ? '✓ Valid Format' : '✕ Invalid Format'}
              </strong>

              {result.valid ? (
                <div className="result-details">
                  <p><strong>Number:</strong> {result.identifier}</p>
                  <p><strong>Entity Type:</strong> {result.entityType}</p>

                  {identifierType === 'CIN' && (
                    <>
                      <p><strong>Listing Status:</strong> {result.listingStatus}</p>
                      <p><strong>State:</strong> {result.state} ({result.stateCode})</p>
                      <p><strong>Incorporation Year:</strong> {result.incorporationYear}</p>
                      <p><strong>Company Type:</strong> {result.companyType}</p>
                      <p><strong>Industry Code:</strong> {result.industryCode}</p>
                      <p><strong>Registration Number:</strong> {result.registrationNumber}</p>
                    </>
                  )}

                  {identifierType === 'LLPIN' && (
                    <>
                      <p><strong>Registration Code:</strong> {result.registrationCode}</p>
                      <p><strong>Registration Number:</strong> {result.registrationNumber}</p>
                    </>
                  )}
                </div>
              ) : (
                <p>{result.error}</p>
              )}
            </div>
          )}

          <p className="disclaimer">
            This tool checks registration number structure only.
            It does not confirm actual registration or active status
            with the Ministry of Corporate Affairs.
          </p>
        </section>

        <section className="features">
          <div className="feature">
            <span>01</span>
            <h3>CIN Validation</h3>
            <p>Check the 21-character Company Identification Number format.</p>
          </div>

          <div className="feature">
            <span>02</span>
            <h3>LLPIN Validation</h3>
            <p>Check Limited Liability Partnership identification formats.</p>
          </div>

          <div className="feature">
            <span>03</span>
            <h3>Detailed Results</h3>
            <p>View extracted state, year and company classification details.</p>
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

### Step 13 – Save and test

Press `Cmd + S` and open your browser.

Try these examples:

| Test | Input | Expected |
|---|---|---|
| CIN | `L12345TN2020PLC123456` | Valid |
| CIN | `ABC123` | Invalid |
| LLPIN | `ABC-1234` | Valid |
| LLPIN | `1234567` | Invalid |

For the valid CIN, you should see:

- State: Tamil Nadu
- Incorporation year: 2020
- Listing status: Listed
- Company type: Public Limited Company

*These are extracted format fields, not verified company records.*

**Tell me once these tests work.** Next, we'll build bulk CIN checking, which will allow users to validate multiple company numbers at once.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>give me the summary of this chat to continue in the new chat</strong></p></td></tr></tbody></table>

Here is a summary you can copy and paste into a new chat to continue the **CIN Checker (FileSure) project** without explaining everything again.

<WritingBlock id="62841" variant="standard"># CIN Checker (FileSure) – Project Continuation Summary

## 1. Project Overview
I am developing a **CIN and LLPIN Checker web application** called **FileSure** using React and Vite on my MacBook Air through VS Code.

The application currently checks the format of:
- CIN – Company Identification Number
- LLPIN – Limited Liability Partnership Identification Number

## 2. Project Location and Setup
Project folder:
`~/Desktop/filesure-cin-checker`

Development server:
`http://localhost:5173/`

Technologies:
- React
- Vite
- JavaScript
- CSS

To start the project:
```bash
cd ~/Desktop/filesure-cin-checker
npm run dev
```

## 3. Current Project Structure
```text
filesure-cin-checker/
├── public/
├── src/
│   ├── assets/
│   ├── utils/
│   │   └── identifierValidator.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 4. Features Already Developed
- FileSure branding and user interface.
- CIN and LLPIN selection buttons.
- Registration number input.
- Verify Number button.
- Basic CIN and LLPIN format validation.
- Error messages for invalid formats.
- Extraction of CIN information:
  - Listing status
  - State
  - Incorporation year
  - Company type
  - Industry code
  - Registration number
- Extraction of basic LLPIN information.
- Disclaimer explaining that format validation does not confirm actual registration with the Ministry of Corporate Affairs.

## 5. Important Files
### `src/utils/identifierValidator.js`
Contains:
- `validateCIN()`
- `validateLLPIN()`
- `validateIdentifier()`

### `src/App.jsx`
Contains the main FileSure interface and uses the validation functions.

### `src/App.css`
Contains the styling for the application.

## 6. Testing Examples
Current provisional test examples:

| Input | Expected result |
|---|---|
| `L12345TN2020PLC123456` | Valid format |
| `ABC123` | Invalid format |
| `ABC-1234` | Valid under the current provisional LLPIN rule |

**Important:** The current CIN and LLPIN validation rules are preliminary. They must be researched and checked against reliable official sources before being treated as accurate MCA validation.

## 7. Future Development
Potential features planned:
1. Accurate CIN and LLPIN validation based on official formats.
2. Better error messages.
3. Detailed company information extraction.
4. Multiple CIN/LLPIN validation (bulk checking).
5. Results displayed in a table.
6. Copy results.
7. Download results as CSV.
8. Actual company verification using a reliable and legally accessible MCA data source, if available.

## 8. Important Development Instructions
Please follow these instructions while helping me:

- Guide me **one step at a time**.
- Do not give me multiple coding steps together.
- Whenever modifying a file, provide the **complete replacement code**, not just a small code snippet.
- Tell me exactly which file to open and what to replace.
- Wait for my confirmation before moving to the next step.
- Use simple English and explain technical concepts clearly.
- Do not assume a feature is working until I confirm it.
- Do not introduce unnecessary changes to existing working code.

## 9. Current Progress
The validation utility file has been created. The updated `App.jsx` code was provided to connect the validation functions to the interface.

**Next task:** First check whether the updated `App.jsx` works correctly. Test the CIN and LLPIN examples above. After confirming, proceed with researching and correcting the official validation rules before adding more features.

Continue from this point. Do not restart the project from scratch.</WritingBlock>

**One important reminder:** The next chat should continue from the existing code, not rebuild the application.

---

If you want, I can:

- Start bulk CIN checking feature
- Implement exact validation error messages
- Add CSV download for results
