export function scoreColor(s) {
  return s >= 8 ? '#00ff88' : s >= 6 ? '#ffe066' : s >= 4 ? '#ff9f43' : '#ff4757'
}

export function ScoreBar({ score }) {
  const color = scoreColor(score)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ flex: 1, height: '3px', background: 'rgba(255,255,255,0.07)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ width: `${score * 10}%`, height: '100%', background: color, borderRadius: '2px', transition: 'width 0.8s ease' }} />
      </div>
      <span style={{ fontFamily: 'monospace', fontSize: '12px', color, minWidth: '20px', textAlign: 'right' }}>{score}</span>
    </div>
  )
}

export function ScoreRing({ score }) {
  const r = 52, circ = 2 * Math.PI * r
  const color = scoreColor(score)
  return (
    <svg width='136' height='136' viewBox='0 0 136 136'>
      <circle cx='68' cy='68' r={r} fill='none' stroke='rgba(255,255,255,0.06)' strokeWidth='7' />
      <circle cx='68' cy='68' r={r} fill='none' stroke={color} strokeWidth='7'
        strokeDasharray={`${circ * score / 10} ${circ * (1 - score / 10)}`}
        strokeLinecap='round' transform='rotate(-90 68 68)'
        style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: 'stroke-dasharray 1s ease' }}
      />
      <text x='68' y='63' textAnchor='middle' fill={color} fontSize='26' fontFamily='monospace' fontWeight='700'>{score}</text>
      <text x='68' y='80' textAnchor='middle' fill='rgba(255,255,255,0.35)' fontSize='11' fontFamily='monospace'>/10</text>
    </svg>
  )
}
