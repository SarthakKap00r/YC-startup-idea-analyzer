import { useState } from 'react'
import { saveEmail } from '../lib/supabase'
import { trackEvent, Events } from '../lib/analytics'

export default function EmailGate({ onSuccess }) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!email.includes('@')) { setError('Enter a valid email.'); return }
    setLoading(true); setError('')
    try {
      await saveEmail(email)
      trackEvent(Events.EMAIL_SUBMITTED, { email_domain: email.split('@')[1] })
      onSuccess(email)
    } catch (e) {
      // Even if Supabase fails, let the user through — don't block the product
      console.error('Email save failed:', e)
      onSuccess(email)
    } finally { setLoading(false) }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(8,8,14,0.92)',
      backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', zIndex: 100, padding: '20px',
    }}>
      <div style={{
        background: '#111118', border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px', padding: '40px', maxWidth: '440px', width: '100%',
        boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
      }}>
        <div style={{ width: '42px', height: '42px', background: '#f26522', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '15px', color: '#fff', marginBottom: '24px' }}>YC</div>
        <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px', lineHeight: 1.2 }}>Get your free analysis</h2>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: '28px' }}>
          Enter your email to unlock your YC readiness report. We'll also send you tips on strengthening your application.
        </p>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          style={{
            width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '9px', padding: '13px 15px', color: '#e2e2ec', fontSize: '14px',
            fontFamily: 'inherit', outline: 'none', marginBottom: '10px',
          }}
        />
        {error && <p style={{ color: '#ff4757', fontSize: '12px', fontFamily: 'monospace', marginBottom: '10px' }}>{error}</p>}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: '100%', padding: '14px', background: '#f26522', color: '#fff',
            border: 'none', borderRadius: '9px', fontSize: '13px', fontFamily: 'monospace',
            fontWeight: '600', letterSpacing: '1px', cursor: loading ? 'not-allowed' : 'pointer',
            textTransform: 'uppercase', opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? 'Saving ···' : 'Unlock Analysis →'}
        </button>
        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginTop: '16px' }}>
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </div>
  )
}
