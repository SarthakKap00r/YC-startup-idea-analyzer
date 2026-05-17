import { useState } from 'react'
import { DIMENSIONS } from '../lib/constants'
import { ScoreRing, ScoreBar, scoreColor } from './Score'
import { trackEvent, Events } from '../lib/analytics'

export default function Results({ result, onReset }) {
  const [activeTab, setActiveTab] = useState(DIMENSIONS[0].key)
  const activeDim = result.dimensions[activeTab]
  const activeMeta = DIMENSIONS.find(d => d.key === activeTab)

  const handleTabClick = (key) => {
    setActiveTab(key)
    trackEvent(Events.DIMENSION_CLICKED, { dimension: key })
  }

  return (
    <div style={{ animation: 'fadeUp 0.4s ease' }}>
      {/* Summary */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '28px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <ScoreRing score={result.overall_score} />
        <div style={{ flex: 1, minWidth: '220px', display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
          <div>
            <div style={{ fontSize: '10px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '7px' }}>YC Partner Read</div>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'rgba(255,255,255,0.75)', fontStyle: 'italic' }}>"{result.yc_take}"</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ flex: 1, background: 'rgba(0,255,136,0.05)', border: '1px solid rgba(0,255,136,0.13)', borderRadius: '8px', padding: '12px' }}>
              <div style={{ fontSize: '10px', color: '#00ff88', fontFamily: 'monospace', letterSpacing: '1px', marginBottom: '6px' }}>STRENGTHS</div>
              {result.strengths.map((s, i) => <div key={i} style={{ fontSize: '12px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>↑ {s}</div>)}
            </div>
            <div style={{ flex: 1, background: 'rgba(255,71,87,0.05)', border: '1px solid rgba(255,71,87,0.13)', borderRadius: '8px', padding: '12px' }}>
              <div style={{ fontSize: '10px', color: '#ff4757', fontFamily: 'monospace', letterSpacing: '1px', marginBottom: '6px' }}>GAPS</div>
              {result.gaps.map((g, i) => <div key={i} style={{ fontSize: '12px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>↓ {g}</div>)}
            </div>
          </div>
        </div>
      </div>

      {/* Dimension panel */}
      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
        {/* Tabs */}
        <div style={{ flex: '0 0 200px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
          {DIMENSIONS.map(d => {
            const dim = result.dimensions[d.key]
            const active = activeTab === d.key
            return (
              <div key={d.key} onClick={() => handleTabClick(d.key)}
                style={{
                  padding: '10px 12px', borderRadius: '7px', cursor: 'pointer',
                  background: active ? 'rgba(255,255,255,0.07)' : 'transparent',
                  border: `1px solid ${active ? 'rgba(255,255,255,0.1)' : 'transparent'}`,
                  transition: 'all 0.15s',
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontSize: '12px', color: active ? '#e2e2ec' : 'rgba(255,255,255,0.45)', fontWeight: active ? '500' : '400' }}>{d.label}</span>
                  <span style={{ fontFamily: 'monospace', fontSize: '12px', color: scoreColor(dim.score) }}>{dim.score}</span>
                </div>
                <ScoreBar score={dim.score} />
              </div>
            )
          })}
        </div>

        {/* Detail */}
        {activeDim && (
          <div key={activeTab} style={{ flex: 1, minWidth: '240px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '11px', padding: '22px', animation: 'fadeUp 0.25s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '10px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '5px' }}>{activeMeta?.label}</div>
                <div style={{ fontSize: '15px', fontWeight: '500' }}>{activeDim.verdict}</div>
              </div>
              <div style={{ fontSize: '42px', fontWeight: '700', color: scoreColor(activeDim.score), lineHeight: 1, fontFamily: 'monospace' }}>{activeDim.score}</div>
            </div>
            <div style={{ marginBottom: '14px' }}>
              <div style={{ fontSize: '10px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>Analysis</div>
              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'rgba(255,255,255,0.65)' }}>{activeDim.feedback}</p>
            </div>
            <div style={{ background: 'rgba(242,101,34,0.08)', border: '1px solid rgba(242,101,34,0.2)', borderRadius: '8px', padding: '13px' }}>
              <div style={{ fontSize: '10px', fontFamily: 'monospace', color: '#f26522', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>→ Next Action</div>
              <p style={{ fontSize: '13px', lineHeight: 1.65, color: 'rgba(255,255,255,0.7)' }}>{activeDim.suggestion}</p>
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => { trackEvent(Events.ANALYZE_ANOTHER); onReset() }}
          style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.13)', borderRadius: '7px', padding: '9px 18px', color: 'rgba(255,255,255,0.45)', fontSize: '12px', fontFamily: 'monospace', cursor: 'pointer', letterSpacing: '1px' }}>
          ← Analyze Another
        </button>
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.18)', fontFamily: 'monospace' }}>Public YC criteria · Not affiliated with YC</span>
      </div>
    </div>
  )
}
