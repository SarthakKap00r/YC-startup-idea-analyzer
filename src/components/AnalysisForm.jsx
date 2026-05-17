import { useState } from 'react'
import { FORM_FIELDS, SYSTEM_PROMPT, DIMENSIONS } from '../lib/constants'
import { trackEvent, Events } from '../lib/analytics'

export default function AnalysisForm({ onResult }) {
  const [form, setForm] = useState({ idea: '', problem: '', solution: '', traction: '', founder: '', timing: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!form.idea.trim() || !form.problem.trim()) {
      setError('Please fill in at least the idea and problem fields.')
      return
    }
    setError(''); setLoading(true)
    trackEvent(Events.ANALYSIS_STARTED)

    const userContent = [
      `Startup Idea: ${form.idea}`,
      `Problem & Customer: ${form.problem}`,
      `Solution & Differentiation: ${form.solution || 'Not provided'}`,
      `Traction: ${form.traction || 'None yet'}`,
      `Founder Background: ${form.founder || 'Not provided'}`,
      `Why Now: ${form.timing || 'Not provided'}`,
    ].join('\n')

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-5',
          max_tokens: 2048,
          system: SYSTEM_PROMPT,
          messages: [{ role: 'user', content: userContent }],
        }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error.message || data.error)
      const text = data.content?.map(b => b.text || '').join('') || ''
      const parsed = JSON.parse(text.replace(/```json|```/g, '').trim())
      trackEvent(Events.ANALYSIS_COMPLETE, { overall_score: parsed.overall_score })
      onResult(parsed)
    } catch (e) {
      trackEvent(Events.ANALYSIS_ERROR, { reason: e.message })
      setError(`Analysis failed — ${e.message}`)
    } finally { setLoading(false) }
  }

  return (
    <div style={{ animation: 'fadeUp 0.4s ease' }}>
      <div style={{ marginBottom: '36px' }}>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: '700', lineHeight: 1.15, marginBottom: '10px' }}>
          Is your startup<br /><span style={{ color: '#f26522' }}>YC-ready?</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', lineHeight: 1.7, maxWidth: '480px' }}>
          Answer honestly. Specificity = sharper feedback. This mirrors YC's actual application questions.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {FORM_FIELDS.map(f => (
          <div key={f.key}>
            <label style={{ display: 'block', fontSize: '11px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '7px' }}>
              {f.label}
            </label>
            <textarea
              rows={f.rows}
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
              style={{
                width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: '9px', padding: '13px 15px', color: '#e2e2ec', fontSize: '14px',
                lineHeight: 1.6, resize: 'vertical', fontFamily: 'inherit', outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.22)'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
            />
          </div>
        ))}
      </div>

      {error && <p style={{ marginTop: '14px', color: '#ff4757', fontSize: '13px', fontFamily: 'monospace' }}>{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          marginTop: '24px', width: '100%', padding: '15px', background: '#e2e2ec',
          color: '#0b0b10', border: 'none', borderRadius: '9px', fontSize: '13px',
          fontFamily: 'monospace', fontWeight: '600', letterSpacing: '1.5px',
          cursor: loading ? 'not-allowed' : 'pointer', textTransform: 'uppercase',
          opacity: loading ? 0.65 : 1, transition: 'background 0.2s',
        }}
        onMouseEnter={e => { if (!loading) e.target.style.background = '#d0d0df' }}
        onMouseLeave={e => e.target.style.background = '#e2e2ec'}
      >
        {loading ? 'Analyzing ···' : 'Run YC Analysis →'}
      </button>

      {loading && (
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.35)', fontSize: '12px', fontFamily: 'monospace' }}>
          <div style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.1)', borderTop: '2px solid #f26522', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          Evaluating across {DIMENSIONS.length} YC dimensions...
        </div>
      )}
    </div>
  )
}
