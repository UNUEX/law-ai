'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Logo } from '@/components/ui/Logo'

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const [email, setEmail] = useState('')

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-cream relative overflow-hidden">
      <div className="absolute -top-[200px] -right-[200px] w-[700px] h-[700px] rounded-full pointer-events-none" style={{background:'radial-gradient(circle,rgba(201,168,76,0.05) 0%,transparent 70%)'}}/>

      <div className="w-full max-w-[420px] relative z-10">
        <div className="flex justify-center mb-10">
          <Logo size="lg" href="/" />
        </div>

        {!sent ? (
          <div className="bg-white border border-border rounded-2xl p-11 shadow-hero">
            <div className="w-14 h-14 rounded-xl bg-gold-bg border border-gold-light flex items-center justify-center mb-6">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <h1 className="font-serif text-[26px] font-semibold text-navy mb-2.5 tracking-tight">Reset your password</h1>
            <p className="text-md text-text-mid leading-7 mb-7">Enter the email address linked to your account. We&apos;ll send you a secure reset link.</p>
            <form className="flex flex-col gap-4.5" onSubmit={e=>{e.preventDefault();setSent(true)}}>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-text-mid">Email address</label>
                <input type="email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)} className="px-3.5 py-2.5 border border-border rounded text-md outline-none focus:border-gold transition-colors"/>
              </div>
              <button type="submit" className="flex items-center justify-center w-full py-3 rounded bg-gold text-navy text-lg font-semibold hover:bg-gold-muted transition-colors">
                Send reset link
              </button>
            </form>
            <p className="text-center text-md text-text-mid mt-6">
              Remembered it?{' '}
              <Link href="/signin" className="text-gold font-semibold hover:text-gold-muted">Back to sign in</Link>
            </p>
          </div>
        ) : (
          <div className="bg-white border border-border rounded-2xl p-11 shadow-hero text-center">
            <div className="w-14 h-14 rounded-xl bg-[#E8F5F1] border border-[#1E8C6E]/20 flex items-center justify-center mx-auto mb-6">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1E8C6E" strokeWidth="1.5" strokeLinecap="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <h2 className="font-serif text-[26px] font-semibold text-navy mb-2.5 tracking-tight">Check your inbox</h2>
            <p className="text-md text-text-mid leading-7 mb-2">We sent a reset link to</p>
            <p className="text-md font-semibold text-navy mb-7">{email}</p>
            <p className="text-sm text-text-light mb-6">Didn&apos;t get it? Check your spam folder or <button onClick={()=>setSent(false)} className="text-gold font-medium hover:text-gold-muted">try again</button>.</p>
            <Link href="/signin" className="text-md text-gold font-semibold hover:text-gold-muted">← Back to sign in</Link>
          </div>
        )}
      </div>
    </div>
  )
}
