'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { FaqItem } from '@/components/features/FaqItem'

const FAQS = [
  {q:'Can I switch plans later?',a:'Yes. Upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle.'},
  {q:"What happens after the free trial?",a:"You'll be asked to choose a plan. If you don't, your account is paused — no charge. Your data is kept for 30 days."},
  {q:'Do you offer discounts for NGOs or universities?',a:'Yes — 50% discount for registered NGOs and academic institutions. Contact us with proof of status.'},
  {q:'Is there a student plan?',a:'Currently no, but a student discount is in the roadmap. Sign up to be notified.'},
  {q:"How does the Business plan pricing work?",a:"It's based on team size and usage volume. Fill in the contact form and we'll send a custom quote within 24 hours."},
]

const TABLE_ROWS = [
  ['AI consultations','50/month','Unlimited','Unlimited'],
  ['Document analysis','5/month','Unlimited','Unlimited'],
  ['Precedent search','—','✓','✓'],
  ['Document generation','—','Unlimited','Unlimited'],
  ['Jurisdictions','KZ only','All','All'],
  ['Team members','1','1','Up to 50'],
  ['Analytics dashboard','—','—','✓'],
  ['API access','—','—','✓'],
  ['SSO / SAML','—','—','✓'],
  ['Support SLA','2–3 days','Same day','Dedicated'],
]

export default function PricingPage() {
  const [billing, setBilling] = useState<'monthly'|'annual'>('monthly')

  const prices = {
    monthly: { personal: '₸4,990', pro: '₸14,990' },
    annual:  { personal: '₸3,990', pro: '₸11,990' },
  }[billing]

  const plans = [
    { name:'Personal', price:prices.personal, per:'/month', desc:'For individuals navigating personal legal questions and contracts.', features:[['50 AI consultations/month',''],['Document analysis','5 docs/month'],['Contract templates','KZ standard'],['Kazakhstan jurisdiction','only'],['Email support','2–3 day SLA']], disabled:['Precedent search','Team features','API access'], featured:false, cta:'Start 14-day trial', href:'/signup' },
    { name:'Professional', price:prices.pro, per:'/month', desc:'For solo lawyers, consultants, and power users needing full access.', features:[['Unlimited AI consultations',''],['Unlimited document analysis',''],['Precedent search (full database)',''],['All jurisdictions (KZ + international)',''],['Document generation — unlimited',''],['Priority support (same day)',''],['Export to PDF & DOCX','']], disabled:[], featured:true, cta:'Start 14-day trial', href:'/signup' },
    { name:'Business', price:'Custom', per:'', desc:'For law firms, legal departments, and growing teams.', features:[['Up to 50 team members',''],['Role-based access control',''],['Analytics & usage reporting',''],['Billing & invoicing management',''],['SSO / SAML integration',''],['Dedicated account manager',''],['Custom contract templates',''],['SLA guarantee','']], disabled:[], featured:false, cta:'Contact sales →', href:'/for-business' },
  ]

  return (
    <>
      <section className="px-15 pt-20 pb-15 text-center max-w-[700px] mx-auto">
        <Badge className="mb-5">Transparent pricing</Badge>
        <h1 className="font-serif text-[54px] font-semibold text-navy leading-[1.1] tracking-tight mb-5">Pay for what you use.<br/>Nothing hidden.</h1>
        <p className="text-xl text-text-mid leading-7 mb-8">All plans start with a 14-day free trial. No credit card required.</p>
        <div className="flex justify-center items-center gap-3">
          <div className="flex gap-1 bg-[#E8E6E1] rounded-lg p-0.5">
            <button onClick={()=>setBilling('monthly')} className={`px-4 py-1.5 rounded text-sm font-medium transition-all ${billing==='monthly'?'bg-white text-navy shadow-sm':'text-text-mid'}`}>Monthly</button>
            <button onClick={()=>setBilling('annual')} className={`px-4 py-1.5 rounded text-sm font-medium transition-all ${billing==='annual'?'bg-white text-navy shadow-sm':'text-text-mid'}`}>Annual</button>
          </div>
          <span className="text-xs bg-[#E8F5F1] text-[#1E8C6E] px-2.5 py-1 rounded-full font-semibold">Save 20%</span>
        </div>
      </section>

      <section className="px-15 pb-20 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-3 gap-5 items-start">
          {plans.map(p=>(
            <div key={p.name} className={`relative rounded-2xl p-9 ${p.featured?'bg-navy':'bg-white border border-border'}`}>
              {p.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-navy text-2xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wide whitespace-nowrap">Most popular</div>}
              <div className={`text-md font-semibold mb-3 ${p.featured?'text-gold':'text-text-mid'}`}>{p.name}</div>
              <div className="mb-1.5">
                <span className={`font-serif text-[40px] font-bold ${p.featured?'text-white':'text-navy'}`}>{p.price}</span>
                <span className={`text-sm ${p.featured?'text-white/40':'text-text-light'}`}>{p.per}</span>
              </div>
              <p className={`text-sm mb-7 leading-snug min-h-[44px] ${p.featured?'text-white/50':'text-text-mid'}`}>{p.desc}</p>
              <Link href={p.href} className={`flex items-center justify-center py-2.5 rounded text-md font-semibold mb-7 transition-colors ${p.featured?'bg-gold text-navy hover:bg-gold-muted':p.name==='Business'?'bg-navy text-white hover:bg-navy-mid':'bg-transparent text-navy border border-border-mid hover:border-gold'}`}>{p.cta}</Link>
              <div className={`text-2xs font-bold uppercase tracking-widest mb-3.5 ${p.featured?'text-white/30':'text-text-light'}`}>{p.name==='Personal'?"What's included":'Everything in Personal, plus'}</div>
              <ul className="flex flex-col gap-2.5">
                {p.features.map(([f,n])=>(
                  <li key={f} className="flex gap-2.5 items-start">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={p.featured?'#C9A84C':'#1E8C6E'} strokeWidth="2.5" strokeLinecap="round" className="flex-shrink-0 mt-0.5"><polyline points="20,6 9,17 4,12"/></svg>
                    <span className={`text-sm ${p.featured?'text-white/70':'text-text-mid'}`}>{f} <span className={p.featured?'text-white/30':'text-text-light'}>{n}</span></span>
                  </li>
                ))}
                {p.disabled.map(f=>(
                  <li key={f} className="flex gap-2.5 items-start opacity-40">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8A8AA0" strokeWidth="2" strokeLinecap="round" className="flex-shrink-0 mt-0.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    <span className="text-sm text-text-light">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-text-light mt-7">All prices in KZT, excl. VAT · Annual billing saves 20%</p>
      </section>

      {/* Compare table */}
      <section className="px-15 pb-20 max-w-[1000px] mx-auto">
        <h2 className="font-serif text-[36px] font-semibold text-navy text-center mb-10 tracking-tight">Full feature comparison</h2>
        <div className="bg-white border border-border rounded-2xl overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#F8F7F4]">
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-light uppercase tracking-wider w-[40%]">Feature</th>
                {['Personal','Professional','Business'].map(h=><th key={h} className="px-5 py-4 text-center text-sm font-bold text-navy">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {TABLE_ROWS.map(([feat,...vals],i)=>(
                <tr key={feat} className={`border-t border-border ${i%2===0?'bg-white':'bg-[#FAFAF8]'}`}>
                  <td className="px-6 py-3.5 text-md text-text font-medium">{feat}</td>
                  {vals.map((v,j)=>(
                    <td key={j} className="px-5 py-3.5 text-center text-sm" style={{color:v==='—'?'#D4D0C8':v==='✓'?'#1E8C6E':'#0F1629',fontWeight:v==='✓'?700:400}}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-15 pb-20 max-w-[720px] mx-auto">
        <h2 className="font-serif text-[36px] font-semibold text-navy text-center mb-10 tracking-tight">Pricing FAQ</h2>
        <div className="bg-white border border-border rounded-xl overflow-hidden">
          {FAQS.map((f,i)=><FaqItem key={i} question={f.q} answer={f.a} isLast={i===FAQS.length-1}/>)}
        </div>
      </section>

      {/* CTA */}
      <section className="px-15 py-20 bg-navy text-center">
        <div className="max-w-[560px] mx-auto">
          <h2 className="font-serif text-[42px] font-semibold text-white tracking-tight mb-4">Start free. Upgrade when ready.</h2>
          <p className="text-xl text-white/50 mb-9">No contracts. No lock-in. Cancel anytime.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/signup" className="btn-gold text-lg px-8 py-3">Start free trial</Link>
            <Link href="/for-business" className="inline-flex items-center px-6 py-3 rounded bg-transparent text-white/60 border border-white/15 text-lg font-medium hover:text-white/80 transition-colors">Talk to sales</Link>
          </div>
        </div>
      </section>
    </>
  )
}
