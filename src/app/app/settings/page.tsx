'use client'

import { useState } from 'react'

type Section = 'profile' | 'workspace' | 'notifications' | 'security' | 'billing' | 'api'

const NAV_ITEMS: { id: Section; label: string; icon: string }[] = [
  { id: 'profile', label: 'Profile', icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' },
  { id: 'workspace', label: 'Workspace', icon: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>' },
  { id: 'notifications', label: 'Notifications', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>' },
  { id: 'security', label: 'Security', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
  { id: 'billing', label: 'Billing', icon: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>' },
  { id: 'api', label: 'API & Integrations', icon: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>' },
]

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <div onClick={onToggle} style={{ width: 40, height: 22, borderRadius: 11, background: on ? '#C9A84C' : '#D4D0C8', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
      <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 2, left: on ? 20 : 2, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }} />
    </div>
  )
}

export default function SettingsPage() {
  const [section, setSection] = useState<Section>('profile')
  const [toggles, setToggles] = useState({ emailAlerts: true, caseUpdates: true, weeklyDigest: false, productNews: true, twoFactor: false })

  function flip(k: keyof typeof toggles) {
    setToggles(t => ({ ...t, [k]: !t[k] }))
  }

  const cardStyle = { background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, overflow: 'hidden', marginBottom: 16 }
  const rowStyle = { padding: '18px 24px', borderBottom: '1px solid #E8E6E1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }
  const rowLastStyle = { padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }
  const labelStyle = { fontSize: 14, fontWeight: 500, color: '#0F1629', marginBottom: 3 }
  const descStyle = { fontSize: 12, color: '#8A8AA0', lineHeight: 1.5 }
  const inputStyle = { padding: '9px 12px', border: '1.5px solid #E8E6E1', borderRadius: 7, fontSize: 13, color: '#1A1A2E', background: '#fff', outline: 'none', minWidth: 220, fontFamily: "'DM Sans', sans-serif" }

  return (
    <>
      <style>{`
        .settings-nav-btn{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;font-size:13px;font-weight:500;cursor:pointer;transition:all 0.15s;text-align:left;width:100%;background:transparent;border:1px solid transparent;color:#4A4A6A;font-family:'DM Sans',sans-serif}
        .settings-nav-btn:hover{background:#F0EDE8;color:#0F1629}
        .settings-nav-btn.active{background:#FAF5E8;border-color:#E8C97A;color:#0F1629}
      `}</style>
      <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
        {/* Settings nav */}
        <div style={{ width: 200, background: '#fff', borderRight: '1px solid #E8E6E1', padding: '24px 12px', display: 'flex', flexDirection: 'column', gap: 2, flexShrink: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#8A8AA0', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 8px 10px' }}>Settings</div>
          {NAV_ITEMS.map(n => (
            <button key={n.id} onClick={() => setSection(n.id)} className={`settings-nav-btn${section === n.id ? ' active' : ''}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: n.icon }} />
              {n.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '32px 40px', background: '#F6F5F2' }}>
          {section === 'profile' && (
            <>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 600, color: '#0F1629', marginBottom: 6 }}>Profile</h1>
              <p style={{ fontSize: 14, color: '#8A8AA0', marginBottom: 28 }}>Manage your personal information and preferences.</p>

              {/* Avatar */}
              <div style={cardStyle}>
                <div style={rowStyle}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <div style={{ width: 56, height: 56, borderRadius: 28, background: '#1C2333', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, flexShrink: 0 }}>A</div>
                    <div>
                      <div style={labelStyle}>Profile photo</div>
                      <div style={descStyle}>JPG, PNG, or GIF. Max 5MB.</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{ padding: '7px 14px', borderRadius: 7, border: '1.5px solid #E8E6E1', background: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#4A4A6A', fontFamily: "'DM Sans', sans-serif" }}>Upload photo</button>
                    <button style={{ padding: '7px 14px', borderRadius: 7, border: '1.5px solid rgba(201,76,76,0.2)', background: '#FBE8E8', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#C94C4C', fontFamily: "'DM Sans', sans-serif" }}>Remove</button>
                  </div>
                </div>
              </div>

              {/* Fields */}
              <div style={cardStyle}>
                <div style={rowStyle}>
                  <div><div style={labelStyle}>Full name</div><div style={descStyle}>Displayed across your workspace</div></div>
                  <input type="text" defaultValue="Aliya Bekova" style={inputStyle} />
                </div>
                <div style={rowStyle}>
                  <div><div style={labelStyle}>Email address</div><div style={descStyle}>Used for login and notifications</div></div>
                  <input type="email" defaultValue="aliya@seitkali.kz" style={inputStyle} />
                </div>
                <div style={rowLastStyle}>
                  <div><div style={labelStyle}>Job title</div><div style={descStyle}>Shown to your team members</div></div>
                  <input type="text" defaultValue="Lead Counsel" style={inputStyle} />
                </div>
              </div>

              {/* Language */}
              <div style={cardStyle}>
                <div style={rowLastStyle}>
                  <div><div style={labelStyle}>Language</div><div style={descStyle}>Interface and AI response language</div></div>
                  <select style={{ ...inputStyle, background: '#fff' }}>
                    <option>English</option>
                    <option>Русский</option>
                    <option>Қазақша</option>
                  </select>
                </div>
              </div>

              <button style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 7, background: '#C9A84C', color: '#0F1629', border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Save changes
              </button>
            </>
          )}

          {section === 'notifications' && (
            <>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 600, color: '#0F1629', marginBottom: 6 }}>Notifications</h1>
              <p style={{ fontSize: 14, color: '#8A8AA0', marginBottom: 28 }}>Choose what you want to be notified about.</p>
              <div style={cardStyle}>
                {([['emailAlerts', 'Email alerts', 'Get notified by email when cases are updated'], ['caseUpdates', 'Case updates', 'Alerts when team members update shared cases'], ['weeklyDigest', 'Weekly digest', 'A summary of your activity sent every Monday'], ['productNews', 'Product news', 'New features and updates from Law.ai']] as const).map(([k, label, desc], i, arr) => (
                  <div key={k} style={i < arr.length - 1 ? rowStyle : rowLastStyle}>
                    <div><div style={labelStyle}>{label}</div><div style={descStyle}>{desc}</div></div>
                    <Toggle on={toggles[k]} onToggle={() => flip(k)} />
                  </div>
                ))}
              </div>
            </>
          )}

          {section === 'security' && (
            <>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 600, color: '#0F1629', marginBottom: 6 }}>Security</h1>
              <p style={{ fontSize: 14, color: '#8A8AA0', marginBottom: 28 }}>Manage your account security settings.</p>
              <div style={cardStyle}>
                <div style={rowStyle}>
                  <div><div style={labelStyle}>Password</div><div style={descStyle}>Last changed 3 months ago</div></div>
                  <button style={{ padding: '7px 14px', borderRadius: 7, border: '1.5px solid #E8E6E1', background: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#4A4A6A', fontFamily: "'DM Sans', sans-serif" }}>Change password</button>
                </div>
                <div style={rowLastStyle}>
                  <div><div style={labelStyle}>Two-factor authentication</div><div style={descStyle}>Add an extra layer of security to your account</div></div>
                  <Toggle on={toggles.twoFactor} onToggle={() => flip('twoFactor')} />
                </div>
              </div>
              <div style={cardStyle}>
                <div style={{ padding: '18px 24px' }}>
                  <div style={labelStyle}>Active sessions</div>
                  <div style={{ ...descStyle, marginBottom: 16 }}>You are currently signed in on these devices.</div>
                  {[{ device: 'Chrome on Windows · Almaty, KZ', current: true }, { device: 'Safari on iPhone · Almaty, KZ', current: false }].map(s => (
                    <div key={s.device} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #E8E6E1' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.current ? '#1E8C6E' : '#D4D0C8' }} />
                        <span style={{ fontSize: 13, color: '#4A4A6A' }}>{s.device}</span>
                        {s.current && <span style={{ fontSize: 10, background: '#E8F5F1', color: '#1E8C6E', padding: '2px 7px', borderRadius: 8, fontWeight: 700 }}>Current</span>}
                      </div>
                      {!s.current && <button style={{ fontSize: 12, color: '#C94C4C', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>Sign out</button>}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {section === 'billing' && (
            <>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 600, color: '#0F1629', marginBottom: 6 }}>Billing</h1>
              <p style={{ fontSize: 14, color: '#8A8AA0', marginBottom: 28 }}>Manage your subscription and payment details.</p>
              <div style={{ background: '#0F1629', borderRadius: 12, padding: 24, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#C9A84C', marginBottom: 8 }}>Professional Plan</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: '#fff' }}>₸14,990<span style={{ fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: 400, color: 'rgba(255,255,255,0.4)' }}>/month</span></div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Next billing: June 2, 2026</div>
                  </div>
                  <button style={{ padding: '8px 14px', borderRadius: 7, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Manage plan</button>
                </div>
              </div>
              <div style={cardStyle}>
                <div style={rowStyle}>
                  <div><div style={labelStyle}>Payment method</div><div style={descStyle}>Visa ending in 4242</div></div>
                  <button style={{ padding: '7px 14px', borderRadius: 7, border: '1.5px solid #E8E6E1', background: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#4A4A6A', fontFamily: "'DM Sans', sans-serif" }}>Update</button>
                </div>
                <div style={{ padding: '18px 24px' }}>
                  <div style={{ ...labelStyle, marginBottom: 12 }}>Recent invoices</div>
                  {[['May 2, 2026', '₸14,990', 'Paid'], ['Apr 2, 2026', '₸14,990', 'Paid'], ['Mar 2, 2026', '₸14,990', 'Paid']].map(([date, amount, status]) => (
                    <div key={date} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #E8E6E1' }}>
                      <span style={{ fontSize: 13, color: '#4A4A6A' }}>{date}</span>
                      <span style={{ fontSize: 13, fontWeight: 500, color: '#0F1629' }}>{amount}</span>
                      <span style={{ fontSize: 10, background: '#E8F5F1', color: '#1E8C6E', padding: '2px 8px', borderRadius: 8, fontWeight: 700 }}>{status}</span>
                      <button style={{ fontSize: 12, color: '#C9A84C', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>Download</button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {(section === 'workspace' || section === 'api') && (
            <>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 600, color: '#0F1629', marginBottom: 6 }}>{section === 'api' ? 'API & Integrations' : 'Workspace'}</h1>
              <p style={{ fontSize: 14, color: '#8A8AA0', marginBottom: 28 }}>This section is coming soon.</p>
              <div style={{ ...cardStyle, padding: 32, textAlign: 'center' as const }}>
                <div style={{ fontSize: 14, color: '#8A8AA0' }}>Coming soon</div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
