'use client'

import { useState } from 'react'
import Link from 'next/link'

const MEMBERS = [
  { init: 'A', name: 'Aliya Bekova', email: 'aliya@seitkali.kz', role: 'Lead Counsel', plan: 'Admin', q: 89, d: 24, status: 'active', joined: 'Jan 2026' },
  { init: 'D', name: 'Dmitri Volkov', email: 'dmitri@seitkali.kz', role: 'Associate', plan: 'Member', q: 67, d: 18, status: 'active', joined: 'Feb 2026' },
  { init: 'M', name: 'Mira Seitkali', email: 'mira@seitkali.kz', role: 'Partner', plan: 'Admin', q: 45, d: 31, status: 'active', joined: 'Jan 2026' },
  { init: 'T', name: 'Timur Akhmetov', email: 'timur@seitkali.kz', role: 'Trainee', plan: 'Member', q: 23, d: 8, status: 'active', joined: 'Mar 2026' },
  { init: 'S', name: 'Sara Nurlanovna', email: 'sara@seitkali.kz', role: 'Associate', plan: 'Member', q: 0, d: 0, status: 'invited', joined: '—' },
]

export default function TeamPage() {
  const [showInvite, setShowInvite] = useState(false)

  return (
    <div style={{ padding: '32px 36px', background: '#F6F5F2', minHeight: '100%', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 600, color: '#0F1629' }}>Team</h1>
          <p style={{ fontSize: 13, color: '#8A8AA0', marginTop: 3 }}>Manage your workspace members and roles</p>
        </div>
        <button onClick={() => setShowInvite(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 7, background: '#C9A84C', color: '#0F1629', fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none', fontFamily: "'DM Sans', sans-serif" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0F1629" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Invite member
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Total members', value: '4', sub: '1 invite pending' },
          { label: 'Seats used', value: '4 / 50', sub: 'Business plan' },
          { label: 'Total queries this month', value: '224', sub: 'Across all members' },
        ].map(s => (
          <div key={s.label} style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, padding: '20px 22px' }}>
            <div style={{ fontSize: 12, color: '#8A8AA0', fontWeight: 500, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 700, color: '#0F1629', marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: '#8A8AA0' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Members table */}
      <div style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid #E8E6E1' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#0F1629' }}>Members</div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #E8E6E1', background: '#FAFAF8' }}>
              {['Member','Role','Access','Queries','Docs','Joined',''].map(h => (
                <th key={h} style={{ padding: '10px 20px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#8A8AA0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MEMBERS.map((m, i) => (
              <tr key={m.email} style={{ borderBottom: i < MEMBERS.length - 1 ? '1px solid #E8E6E1' : 'none' }}>
                <td style={{ padding: '14px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: m.status === 'invited' ? '#E8E6E1' : '#1C2333', color: m.status === 'invited' ? '#8A8AA0' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{m.init}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#0F1629' }}>{m.name}</div>
                      <div style={{ fontSize: 11, color: '#8A8AA0' }}>{m.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '14px 20px', fontSize: 13, color: '#4A4A6A' }}>{m.role}</td>
                <td style={{ padding: '14px 20px' }}>
                  <span style={{ padding: '3px 9px', borderRadius: 8, fontSize: 10, fontWeight: 700, background: m.plan === 'Admin' ? '#FAF5E8' : '#F0EDE8', color: m.plan === 'Admin' ? '#A8893A' : '#4A4A6A' }}>{m.plan}</span>
                </td>
                <td style={{ padding: '14px 20px', fontSize: 13, color: '#0F1629', fontWeight: 500 }}>{m.q || '—'}</td>
                <td style={{ padding: '14px 20px', fontSize: 13, color: '#0F1629', fontWeight: 500 }}>{m.d || '—'}</td>
                <td style={{ padding: '14px 20px', fontSize: 12, color: '#8A8AA0' }}>
                  {m.status === 'invited'
                    ? <span style={{ padding: '3px 9px', borderRadius: 8, fontSize: 10, fontWeight: 700, background: '#FBF0E8', color: '#C9854C' }}>Invited</span>
                    : m.joined}
                </td>
                <td style={{ padding: '14px 20px' }}>
                  <button style={{ fontSize: 12, color: '#8A8AA0', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>•••</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invite modal */}
      {showInvite && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,22,41,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setShowInvite(false)}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 36, width: 440, boxShadow: '0 24px 64px rgba(15,22,41,0.2)' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, fontWeight: 600, color: '#0F1629', marginBottom: 6 }}>Invite a team member</h2>
            <p style={{ fontSize: 14, color: '#4A4A6A', marginBottom: 24 }}>They'll receive an email to join your workspace.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: '#4A4A6A' }}>Email address</label>
                <input type="email" placeholder="colleague@company.com" style={{ padding: '11px 14px', border: '1.5px solid #E8E6E1', borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: '#4A4A6A' }}>Role</label>
                <select style={{ padding: '11px 14px', border: '1.5px solid #E8E6E1', borderRadius: 8, fontSize: 14, outline: 'none', background: '#fff', fontFamily: "'DM Sans', sans-serif" }}>
                  <option>Member</option>
                  <option>Admin</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button onClick={() => setShowInvite(false)} style={{ flex: 1, padding: 11, borderRadius: 8, border: '1.5px solid #E8E6E1', background: '#fff', fontSize: 14, fontWeight: 500, cursor: 'pointer', color: '#4A4A6A', fontFamily: "'DM Sans', sans-serif" }}>Cancel</button>
                <button onClick={() => setShowInvite(false)} style={{ flex: 1, padding: 11, borderRadius: 8, border: 'none', background: '#C9A84C', fontSize: 14, fontWeight: 600, cursor: 'pointer', color: '#0F1629', fontFamily: "'DM Sans', sans-serif" }}>Send invite</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
