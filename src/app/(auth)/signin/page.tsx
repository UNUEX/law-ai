'use client'

import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { Logo } from '@/components/ui/Logo'

const LEFT_FEATURES = [
  { icon: '<rect x="11" y="2" width="2" height="20" rx="1"/><line x1="5" y1="9" x2="19" y2="9"/><path d="M3 14 Q6 18 9 14"/><path d="M15 14 Q18 18 21 14"/><path d="M9 22h6"/>', text: 'Kazakhstan law database, updated daily' },
  { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', text: '256-bit encrypted. Your data stays yours.' },
  { icon: '<polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/>', text: 'Answers in under 3 seconds, every time' },
]

export default function SignInPage() {
  const [loading, setLoading] = useState(false)

  async function handleGoogle() {
    setLoading(true)
    await signIn('google', { callbackUrl: '/app/workspace' })
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      <div style={{ background: '#0F1629', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 48, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(201,168,76,0.08) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <Logo dark href="/" />
        <div style={{ zIndex: 1 }}>
          <div style={{ width: 40, height: 3, background: '#C9A84C', borderRadius: 2, marginBottom: 28 }} />
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 500, color: '#fff', lineHeight: 1.5, marginBottom: 24 }}>
            &ldquo;Legal clarity shouldn&apos;t be a privilege reserved for those who can afford expensive counsel.&rdquo;
          </p>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)' }}>— The Law.ai mission</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, zIndex: 1 }}>
          {LEFT_FEATURES.map((f) => (
            <div key={f.text} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: f.icon }} />
              </div>
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48, background: '#F8F7F4' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ marginBottom: 36 }}>
            <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 32, fontWeight: 600, color: '#0F1629', marginBottom: 10 }}>Welcome back</h1>
            <p style={{ fontSize: 15, color: '#4A4A6A', lineHeight: 1.6 }}>Sign in to your Law.ai workspace.</p>
          </div>

          <button onClick={handleGoogle} disabled={loading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', padding: '13px 0', borderRadius: 8, background: loading ? '#F4F3F0' : '#fff', color: '#1A1A2E', border: '1.5px solid #E8E6E1', fontSize: 15, fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer', marginBottom: 24, fontFamily: "'DM Sans', sans-serif" }}>
            {loading ? (
              <div style={{ width: 18, height: 18, border: '2px solid #D4D0C8', borderTopColor: '#C9A84C', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            )}
            {loading ? 'Redirecting...' : 'Continue with Google'}
          </button>

          <div style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 10, padding: '14px 18px', marginBottom: 24 }}>
            <p style={{ fontSize: 12, color: '#8A8AA0', lineHeight: 1.6 }}>🔒 We use Google OAuth — no password needed. Your Google account is used only to identify you.</p>
          </div>

          <p style={{ textAlign: 'center', fontSize: 14, color: '#4A4A6A' }}>
            Don&apos;t have an account?{' '}
            <Link href="/signup" style={{ color: '#C9A84C', fontWeight: 600, textDecoration: 'none' }}>Create one free →</Link>
          </p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    </div>
  )
}
