import Link from 'next/link'

const CASES = [
  { id: 'C-2024-89', title: 'Kaspi lease renegotiation', who: 'D. Volkov', status: 'active', risk: 'low', when: '2h ago' },
  { id: 'C-2024-88', title: 'Employee NDA review', who: 'A. Bekova', status: 'review', risk: 'medium', when: '5h ago' },
  { id: 'C-2024-87', title: 'IP assignment agreement', who: 'M. Seitkali', status: 'active', risk: 'low', when: '1d ago' },
  { id: 'C-2024-86', title: 'Tax dispute documentation', who: 'D. Volkov', status: 'closed', risk: 'high', when: '2d ago' },
  { id: 'C-2024-85', title: 'Shareholder agreement v3', who: 'A. Bekova', status: 'active', risk: 'medium', when: '3d ago' },
]

const TEAM = [
  { init: 'A', name: 'Aliya Bekova', role: 'Lead Counsel', q: 89, d: 24 },
  { init: 'D', name: 'Dmitri Volkov', role: 'Associate', q: 67, d: 18 },
  { init: 'M', name: 'Mira Seitkali', role: 'Partner', q: 45, d: 31 },
  { init: 'T', name: 'Timur Akhmetov', role: 'Trainee', q: 23, d: 8 },
]

const statusStyle: Record<string, { bg: string; color: string }> = {
  active: { bg: '#E8F5F1', color: '#1E8C6E' },
  review: { bg: '#FBF0E8', color: '#C9854C' },
  closed: { bg: '#F0EDE8', color: '#4A4A6A' },
}

const riskStyle: Record<string, { bg: string; color: string }> = {
  low: { bg: '#E8F5F1', color: '#1E8C6E' },
  medium: { bg: '#FBF0E8', color: '#C9854C' },
  high: { bg: '#FBE8E8', color: '#C94C4C' },
}

const months = ['J','F','M','A','M','J','J','A','S','O','N','D']
const bars = [40,65,50,80,72,90,68,95,75,85,60,88]

export default function DashboardPage() {
  return (
    <div style={{ padding: '32px 36px', background: '#F6F5F2', minHeight: '100%', overflowY: 'auto' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 600, color: '#0F1629' }}>Overview</h1>
          <p style={{ fontSize: 13, color: '#8A8AA0', marginTop: 3 }}>Week of May 2–8, 2026</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 7, border: '1.5px solid #D4D0C8', background: '#fff', color: '#4A4A6A', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><polyline points="8,17 12,21 16,17"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
            Export
          </button>
          <Link href="/app/workspace" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 7, background: '#C9A84C', color: '#0F1629', fontSize: 13, fontWeight: 600, textDecoration: 'none', fontFamily: "'DM Sans', sans-serif" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0F1629" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New case
          </Link>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Active cases', value: '34', delta: '+5 this week' },
          { label: 'Documents analyzed', value: '128', delta: '+23 this month' },
          { label: 'Avg. response time', value: '2.1s', delta: '↓ 0.3s vs last month' },
          { label: 'Team members', value: '12', delta: '2 invites pending' },
        ].map(s => (
          <div key={s.label} style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, padding: '20px 22px' }}>
            <div style={{ fontSize: 12, color: '#8A8AA0', fontWeight: 500, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 30, fontWeight: 700, color: '#0F1629', marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: '#8A8AA0' }}>{s.delta}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 20 }}>
        {/* Bar chart */}
        <div style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, padding: '20px 22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#0F1629' }}>AI consultations</div>
              <div style={{ fontSize: 12, color: '#8A8AA0', marginTop: 2 }}>Monthly, 2025–2026</div>
            </div>
            <span style={{ padding: '2px 10px', borderRadius: 10, background: '#E8F5F1', color: '#1E8C6E', fontSize: 11, fontWeight: 700 }}>+34% YoY</span>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 88 }}>
            {bars.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ width: '100%', borderRadius: 3, background: i === 11 ? '#C9A84C' : i >= 9 ? '#0F1629' : '#E8E6E1', height: `${v}%`, minHeight: 3 }} />
                <div style={{ fontSize: 8, color: '#8A8AA0' }}>{months[i]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Donut */}
        <div style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, padding: '20px 22px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#0F1629', marginBottom: 3 }}>Cases by type</div>
          <div style={{ fontSize: 12, color: '#8A8AA0', marginBottom: 16 }}>This month</div>
          <svg width="100" height="100" viewBox="0 0 42 42" style={{ display: 'block', margin: '0 auto 16px' }}>
            <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="#0F1629" strokeWidth="7" strokeDasharray="40 60" strokeDashoffset="25"/>
            <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="#C9A84C" strokeWidth="7" strokeDasharray="30 70" strokeDashoffset="-15"/>
            <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="#1E8C6E" strokeWidth="7" strokeDasharray="20 80" strokeDashoffset="-45"/>
            <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="#E8E6E1" strokeWidth="7" strokeDasharray="10 90" strokeDashoffset="-65"/>
            <text x="21" y="25" textAnchor="middle" style={{ fontFamily: "'Playfair Display', serif", fontSize: '7px', fontWeight: 700, fill: '#0F1629' }}>34</text>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {[['Corporate','40%','#0F1629'],['Labor','30%','#C9A84C'],['Property','20%','#1E8C6E'],['Other','10%','#E8E6E1']].map(([l,p,c]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
                <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                  <span style={{ color: '#4A4A6A' }}>{l}</span>
                </div>
                <span style={{ fontWeight: 600, color: '#0F1629' }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent cases */}
      <div style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, marginBottom: 20, overflow: 'hidden' }}>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid #E8E6E1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#0F1629' }}>Recent cases</div>
          <Link href="/app/workspace" style={{ fontSize: 13, color: '#C9A84C', fontWeight: 500, textDecoration: 'none' }}>View all →</Link>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #E8E6E1', background: '#FAFAF8' }}>
              {['Case ID','Title','Assignee','Status','Risk','Updated'].map(h => (
                <th key={h} style={{ padding: '10px 20px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#8A8AA0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CASES.map((c, i) => (
              <tr key={c.id} style={{ borderBottom: i < CASES.length - 1 ? '1px solid #E8E6E1' : 'none' }}>
                <td style={{ padding: '14px 20px', fontSize: 11, color: '#8A8AA0', fontFamily: 'monospace' }}>{c.id}</td>
                <td style={{ padding: '14px 20px', fontSize: 13, fontWeight: 500, color: '#0F1629' }}>{c.title}</td>
                <td style={{ padding: '14px 20px', fontSize: 13, color: '#4A4A6A' }}>{c.who}</td>
                <td style={{ padding: '14px 20px' }}>
                  <span style={{ padding: '3px 9px', borderRadius: 8, fontSize: 10, fontWeight: 700, textTransform: 'uppercase', background: statusStyle[c.status]?.bg, color: statusStyle[c.status]?.color }}>{c.status}</span>
                </td>
                <td style={{ padding: '14px 20px' }}>
                  <span style={{ padding: '3px 9px', borderRadius: 8, fontSize: 10, fontWeight: 700, textTransform: 'uppercase', background: riskStyle[c.risk]?.bg, color: riskStyle[c.risk]?.color }}>{c.risk}</span>
                </td>
                <td style={{ padding: '14px 20px', fontSize: 12, color: '#8A8AA0' }}>{c.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Team usage */}
      <div style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid #E8E6E1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#0F1629' }}>Team usage</div>
          <button style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '7px 12px', borderRadius: 7, border: '1.5px solid #D4D0C8', background: '#fff', color: '#4A4A6A', fontSize: 12, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Manage team</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
          {TEAM.map((u, i) => (
            <div key={u.name} style={{ padding: '20px', borderRight: i < 3 ? '1px solid #E8E6E1' : 'none' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
                <div style={{ width: 34, height: 34, borderRadius: 17, background: '#1C2333', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{u.init}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#0F1629' }}>{u.name}</div>
                  <div style={{ fontSize: 11, color: '#8A8AA0' }}>{u.role}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#0F1629' }}>{u.q}</div>
                  <div style={{ fontSize: 11, color: '#8A8AA0' }}>queries</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#0F1629' }}>{u.d}</div>
                  <div style={{ fontSize: 11, color: '#8A8AA0' }}>docs</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
