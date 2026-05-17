import { useState, useEffect } from 'react'
import EmailGate from './components/EmailGate'
import AnalysisForm from './components/AnalysisForm'
import Results from './components/Results'
import { trackEvent, Events, GA_ID } from './lib/analytics'

export default function App() {
  const [email, setEmail] = useState(() => localStorage.getItem('yc_email') || '')
  const [result, setResult] = useState(null)

  useEffect(() => {
    // Inject GA4 script
    if (GA_ID && !document.getElementById('ga4-script')) {
      const s = document.createElement('script')
      s.id = 'ga4-script'
      s.async = true
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
      document.head.appendChild(s)
      window.dataLayer = window.dataLayer || []
      window.gtag = function () { window.dataLayer.push(arguments) }
      window.gtag('js', new Date())
      window.gtag('config', GA_ID)
    }
    trackEvent(Events.PAGE_VIEW)
  }, [])

  const handleEmailSuccess = (e) => {
    localStorage.setItem('yc_email', e)
    setEmail(e)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0b0b10', color: '#e2e2ec', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:translateY(0) } }
        @keyframes spin { to { transform: rotate(360deg) } }
      `}</style>

      {/* Gate — show only if no email yet */}
      {!email && <EmailGate onSuccess={handleEmailSuccess} />}

      {/* Nav */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '18px 32px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ width: '34px', height: '34px', background: '#f26522', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '13px', color: '#fff' }}>YC</div>
        <div>
          <div style={{ fontWeight: '600', fontSize: '15px', letterSpacing: '0.5px' }}>Founder Lens</div>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>YC-Criteria Startup Analyzer · Not affiliated with Y Combinator</div>
        </div>
        {email && (
          <div style={{ marginLeft: 'auto', fontSize: '12px', color: 'rgba(255,255,255,0.25)', fontFamily: 'monospace' }}>{email}</div>
        )}
      </div>

      {/* Main */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '36px 20px' }}>
        {!result
          ? <AnalysisForm onResult={setResult} />
          : <Results result={result} onReset={() => setResult(null)} />
        }
      </div>
    </div>
  )
}
