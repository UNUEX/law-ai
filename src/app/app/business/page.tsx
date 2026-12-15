'use client'

import Link from 'next/link'

export default function BusinessPage() {
  return (
    <div style={{ padding: '32px 36px', background: '#F6F5F2', minHeight: '100%', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 600, color: '#0F1629' }}>Business</h1>
          <p style={{ fontSize: 13, color: '#8A8AA0', marginTop: 3 }}>Seitkali & Partners · Business Plan</p>
        </div>
        <Link href="/for-business" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 7, background: '#C9A84C', color: '#0F1629', fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif" }}>
          Upgrade plan
        </Link>
      </div>

      {/* Plan card */}
      <div style={{ background: '#0F1629', borderRadius: 12, padding: '28px 32px', marginBottom: 20, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle,rgba(201,168,76,0.1) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#C9A84C', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Current plan</div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 32, fontWeight: 700, color: '#fff', marginBottom: 4 }}>Business</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>Up to 50 members · Renews June 2, 2026</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[['4 / 50', 'Seats used'], ['Unlimited', 'AI consultations'], ['Unlimited', 'Documents'], ['Dedicated', 'Support']].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#fff' }}>{v}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', title: 'Team workspace', desc: 'Shared cases, documents and research with role-based access.', active: true },
          { icon: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>', title: 'Analytics', desc: 'Track usage, efficiency, and legal risk exposure across your team.', active: true },
          { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'Compliance monitoring', desc: 'Regulatory change alerts and compliance checklists.', active: true },
          { icon: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>', title: 'API access', desc: 'Connect Law.ai to your internal tools and document systems.', active: false },
          { icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', title: 'SSO / SAML', desc: 'Single sign-on for enterprise identity providers.', active: false },
          { icon: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>', title: 'Custom templates', desc: 'Organization-specific document templates and clause libraries.', active: true },
        ].map(f => (
          <div key={f.title} style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, background: f.active ? '#FAF5E8' : '#F4F3F0', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={f.active ? '#C9A84C' : '#8A8AA0'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: f.icon }} />
              </div>
              {f.active
                ? <span style={{ fontSize: 10, background: '#E8F5F1', color: '#1E8C6E', padding: '3px 8px', borderRadius: 8, fontWeight: 700 }}>Active</span>
                : <span style={{ fontSize: 10, background: '#F0EDE8', color: '#8A8AA0', padding: '3px 8px', borderRadius: 8, fontWeight: 700 }}>Add-on</span>}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#0F1629', marginBottom: 6 }}>{f.title}</div>
            <div style={{ fontSize: 12, color: '#8A8AA0', lineHeight: 1.6 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Usage this month */}
      <div style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid #E8E6E1' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#0F1629' }}>Usage this month</div>
        </div>
        <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: 'AI consultations', used: 224, total: 'Unlimited', pct: 45 },
            { label: 'Documents analyzed', used: 81, total: 'Unlimited', pct: 30 },
            { label: 'Team members', used: 4, total: 50, pct: 8 },
          ].map(u => (
            <div key={u.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: '#0F1629' }}>{u.label}</span>
                <span style={{ fontSize: 13, color: '#8A8AA0' }}>{u.used} / {u.total}</span>
              </div>
              <div style={{ height: 6, background: '#F0EDE8', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${u.pct}%`, background: '#C9A84C', borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
