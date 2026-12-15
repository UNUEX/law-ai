'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'

export default function SignUpPage() {
  const [showPw, setShowPw] = useState(false)
  const [plan, setPlan] = useState<'personal'|'professional'>('personal')
  const [pwStrength, setPwStrength] = useState(0)

  function calcStrength(v: string) {
    if (v.length === 0) return 0
    if (v.length < 4) return 1
    if (v.length < 8) return 2
    if (v.length < 12) return 3
    return 4
  }

  const strengthColors = ['#E8E6E1','#C94C4C','#C9854C','#C9A84C','#1E8C6E']

  return (
    <div className="min-h-screen grid grid-cols-2">
      {/* LEFT */}
      <div className="bg-navy flex flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute -top-[100px] -right-[100px] w-[500px] h-[500px] rounded-full pointer-events-none" style={{background:'radial-gradient(circle,rgba(201,168,76,0.08) 0%,transparent 70%)'}}/>
        <Logo dark href="/" />
        <div className="z-10">
          <div className="text-sm font-bold text-gold uppercase tracking-widest mb-4">Free for 14 days</div>
          <h2 className="font-serif text-[32px] font-semibold text-white leading-[1.4] mb-8 tracking-tight">Start with full access.<br/>No credit card required.</h2>
          <div className="flex flex-col gap-4">
            {['Unlimited AI legal consultations during trial','Document analysis & contract review','Full Kazakhstan law database access','Cancel anytime — no questions asked'].map(t=>(
              <div key={t} className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-[#1E8C6E]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#1E8C6E" strokeWidth="2.5" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>
                </div>
                <span className="text-md text-white/65 leading-snug">{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="z-10 bg-white/[0.04] border border-white/[0.08] rounded-xl p-5">
          <div className="flex gap-0.5 mb-2.5">
            {[1,2,3,4,5].map(i=><svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#C9A84C" stroke="#C9A84C" strokeWidth="1"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2"/></svg>)}
          </div>
          <p className="text-md text-white/65 leading-6 mb-3">&ldquo;Set up in 5 minutes. Had my first legal answer in under a minute.&rdquo;</p>
          <div className="text-sm text-white/35">Timur A. · Entrepreneur, Almaty</div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-start justify-center p-12 overflow-y-auto bg-cream">
        <div className="w-full max-w-[440px] pt-3">
          <div className="mb-7">
            <h1 className="font-serif text-[30px] font-semibold text-navy mb-2 tracking-tight">Create your account</h1>
            <p className="text-md text-text-mid">14-day free trial · No credit card</p>
          </div>

          <button className="flex items-center justify-center gap-2.5 w-full py-2.5 rounded bg-white border border-border text-md font-medium text-text-mid hover:border-gold transition-colors mb-5">
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Sign up with Google
          </button>

          <div className="flex items-center gap-3 text-sm text-text-light mb-5">
            <div className="flex-1 h-px bg-border"/>or with email<div className="flex-1 h-px bg-border"/>
          </div>

          {/* Plan picker */}
          <div className="mb-5">
            <div className="text-sm font-medium text-text-mid mb-2.5">Choose your plan</div>
            <div className="grid grid-cols-2 gap-2">
              {([['personal','Personal','₸4,990'],['professional','Professional','₸14,990']] as const).map(([id,name,price])=>(
                <div key={id} onClick={()=>setPlan(id)} className={`p-3.5 rounded-lg cursor-pointer transition-all ${plan===id?'border-gold bg-gold-bg border-[1.5px]':'border-border bg-white border-[1.5px] hover:border-gold'}`}>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-semibold text-text-mid">{name}</span>
                    {id==='professional'&&<span className="text-2xs bg-gold-bg text-gold-muted px-1.5 py-px rounded font-bold uppercase">Popular</span>}
                  </div>
                  <div className="font-serif text-xl font-bold text-navy">{price}<span className="text-xs font-sans font-normal text-text-light">/mo</span></div>
                </div>
              ))}
            </div>
          </div>

          <form className="flex flex-col gap-3.5" onSubmit={e=>e.preventDefault()}>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-text-mid">First name</label>
                <input type="text" placeholder="Aliya" className="px-3.5 py-2.5 border border-border rounded text-md outline-none focus:border-gold transition-colors"/>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-text-mid">Last name</label>
                <input type="text" placeholder="Bekova" className="px-3.5 py-2.5 border border-border rounded text-md outline-none focus:border-gold transition-colors"/>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-mid">Work email</label>
              <input type="email" placeholder="you@company.com" className="px-3.5 py-2.5 border border-border rounded text-md outline-none focus:border-gold transition-colors"/>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-mid">Password</label>
              <div className="relative">
                <input type={showPw?'text':'password'} placeholder="Min. 8 characters" onChange={e=>setPwStrength(calcStrength(e.target.value))} className="w-full px-3.5 py-2.5 pr-11 border border-border rounded text-md outline-none focus:border-gold transition-colors"/>
                <button type="button" onClick={()=>setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light hover:text-text-mid">
                  {showPw?<EyeOff size={16}/>:<Eye size={16}/>}
                </button>
              </div>
              <div className="flex gap-1 mt-1">
                {[1,2,3,4].map(i=><div key={i} className="flex-1 h-0.5 rounded transition-colors" style={{background:i<=pwStrength?strengthColors[pwStrength]:'#E8E6E1'}}/>)}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-mid">Organization <span className="font-normal text-text-light">(optional)</span></label>
              <input type="text" placeholder="Company or law firm name" className="px-3.5 py-2.5 border border-border rounded text-md outline-none focus:border-gold transition-colors"/>
            </div>
            <div className="flex items-start gap-2.5 mt-1">
              <input type="checkbox" id="terms" className="w-4 h-4 accent-gold mt-0.5 cursor-pointer"/>
              <label htmlFor="terms" className="text-sm text-text-mid cursor-pointer leading-snug">
                I agree to Law.ai&apos;s <Link href="#" className="text-gold">Terms of Service</Link> and <Link href="#" className="text-gold">Privacy Policy</Link>
              </label>
            </div>
            <Link href="/app/onboarding" className="flex items-center justify-center w-full py-3 rounded bg-gold text-navy text-lg font-semibold hover:bg-gold-muted transition-colors mt-2">
              Create account — free for 14 days
            </Link>
          </form>

          <p className="text-center text-md text-text-mid mt-6">
            Already have an account?{' '}
            <Link href="/signin" className="text-gold font-semibold hover:text-gold-muted">Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
