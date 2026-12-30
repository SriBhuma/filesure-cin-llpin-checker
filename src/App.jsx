import { useState } from 'react'
import { validateIdentifier } from './utils/identifierValidator'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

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