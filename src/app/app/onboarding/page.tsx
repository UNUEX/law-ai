'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { cn } from '@/lib/utils'

type Segment = 'personal' | 'lawyer' | 'business' | null

const SEGMENTS = [
  { id: 'personal' as const, title: "I'm an individual", desc: 'Personal legal questions, contracts, disputes', icon: '<circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>' },
  { id: 'lawyer' as const, title: "I'm a lawyer", desc: 'Legal research, case prep, precedent search', icon: '<rect x="11" y="2" width="2" height="20" rx="1"/><line x1="5" y1="9" x2="19" y2="9"/><path d="M3 14 Q6 18 9 14"/><path d="M15 14 Q18 18 21 14"/><path d="M9 22h6"/>' },
  { id: 'business' as const, title: 'I run a business', desc: 'Corporate law, contracts, compliance, team access', icon: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22V12h6v10"/><path d="M8 7h.01"/><path d="M12 7h.01"/><path d="M16 7h.01"/>' },
]

const JURISDICTIONS = ['Kazakhstan (KZ)', 'Russia (RU)', 'International / UNCITRAL', 'European Union', 'United States']

const SPECIALIZATIONS = ['Corporate & Commercial', 'Labor & Employment', 'Family & Inheritance', 'Property & Real Estate', 'Criminal Law', 'Tax Law', 'IP & Technology', 'Dispute Resolution', 'Banking & Finance', 'Environmental Law']

const STARTER_QUESTIONS = [
  "What are my rights if my employer hasn't paid for 2 months?",
  'Analyze my employment contract for risks',
  'How do I register a new LLP in Kazakhstan?',
]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [segment, setSegment] = useState<Segment>(null)
  const [jurisdictions, setJurisdictions] = useState<string[]>([])
  const [specs, setSpecs] = useState<string[]>([])

  function toggleArr<T>(arr: T[], item: T): T[] {
    return arr.includes(item) ? arr.filter(x => x !== item) : [...arr, item]
  }

  const totalSteps = 4

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-cream relative overflow-hidden">
      <div className="absolute -top-[200px] -right-[200px] w-[700px] h-[700px] rounded-full pointer-events-none" style={{background:'radial-gradient(circle,rgba(201,168,76,0.05) 0%,transparent 70%)'}}/>

      <Logo href="/" className="mb-11 relative z-10" />

      {/* Progress */}
      <div className="w-full max-w-[580px] flex items-center gap-2 mb-10 relative z-10">
        {Array.from({length: totalSteps}).map((_, i) => (
          <div key={i} className={cn('flex items-center gap-2', i < totalSteps - 1 && 'flex-1')}>
            <div className={cn('w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all',
              i < step ? 'bg-[#1E8C6E] text-white' : i === step ? 'bg-navy text-white' : 'bg-border text-text-light'
            )}>
              {i < step ? <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg> : i + 1}
            </div>
            {i === step && <span className="text-xs font-semibold text-navy whitespace-nowrap">{['Who are you?','Jurisdictions','Legal focus','Ready!'][step]}</span>}
            {i < totalSteps - 1 && <div className={cn('flex-1 h-px rounded transition-colors', i < step ? 'bg-[#1E8C6E]' : 'bg-border')}/>}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-[580px] bg-white border border-border rounded-2xl p-12 shadow-hero relative z-10">
        {step === 0 && (
          <>
            <h2 className="font-serif text-[28px] font-semibold text-navy mb-2.5 tracking-tight">How will you use Law.ai?</h2>
            <p className="text-md text-text-mid mb-7 leading-6">This helps us tailor your workspace and AI assistant to your needs.</p>
            <div className="flex flex-col gap-2.5">
              {SEGMENTS.map(s => (
                <div key={s.id} onClick={() => setSegment(s.id)} className={cn('flex items-center gap-3.5 p-4 rounded-xl border-[1.5px] cursor-pointer transition-all', segment === s.id ? 'border-gold bg-gold-bg' : 'border-border bg-white hover:border-gold')}>
                  <div className={cn('w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors', segment === s.id ? 'bg-gold/20' : 'bg-[#F4F3F0]')}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={segment === s.id ? '#A8893A' : '#4A4A6A'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html: s.icon}}/>
                  </div>
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-navy">{s.title}</div>
                    <div className="text-sm text-text-mid mt-0.5">{s.desc}</div>
                  </div>
                  <div className={cn('w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all', segment === s.id ? 'border-gold bg-gold' : 'border-border-mid bg-transparent')}>
                    {segment === s.id && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="font-serif text-[28px] font-semibold text-navy mb-2.5 tracking-tight">Which jurisdictions do you need?</h2>
            <p className="text-md text-text-mid mb-7 leading-6">Select all that apply. You can change this later in settings.</p>
            <div className="flex flex-col gap-2">
              {JURISDICTIONS.map(j => {
                const active = jurisdictions.includes(j)
                return (
                  <div key={j} onClick={() => setJurisdictions(toggleArr(jurisdictions, j))} className={cn('flex items-center justify-between p-3.5 rounded-lg border-[1.5px] cursor-pointer transition-all', active ? 'border-navy bg-[#F0F2F8]' : 'border-border bg-white hover:border-gold')}>
                    <div className="flex items-center gap-2.5">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={active?'#0F1629':'#8A8AA0'} strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                      <span className="text-md font-medium text-navy">{j}</span>
                    </div>
                    <div className={cn('w-4.5 h-4.5 rounded border-2 flex items-center justify-center transition-all', active ? 'border-navy bg-navy' : 'border-border-mid')}>
                      {active && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>}
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="font-serif text-[28px] font-semibold text-navy mb-2.5 tracking-tight">Your legal focus</h2>
            <p className="text-md text-text-mid mb-7 leading-6">Select the areas you work in most. Personalizes your AI assistant.</p>
            <div className="flex flex-wrap gap-2">
              {SPECIALIZATIONS.map(sp => {
                const active = specs.includes(sp)
                return (
                  <button key={sp} onClick={() => setSpecs(toggleArr(specs, sp))} className={cn('inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-[1.5px] text-sm font-medium transition-all', active ? 'border-navy bg-navy text-white' : 'border-border bg-white text-text-mid hover:border-gold')}>
                    {active && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polyline points="20,6 9,17 4,12"/></svg>}
                    {sp}
                  </button>
                )
              })}
            </div>
          </>
        )}

        {step === 3 && (
          <div className="text-center py-4">
            <div className="w-18 h-18 rounded-[18px] bg-gold-bg border-2 border-gold-light flex items-center justify-center mx-auto mb-6">
              <svg width="32" height="32" viewBox="0 0 28 28" fill="none"><rect x="13" y="4" width="2" height="18" rx="1" fill="#C9A84C"/><rect x="7" y="10" width="14" height="1.5" rx="0.75" fill="#C9A84C"/><circle cx="14" cy="4" r="2.5" fill="#C9A84C"/><path d="M4 14 Q7 18 10 14" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round"/><path d="M18 14 Q21 18 24 14" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
            </div>
            <h2 className="font-serif text-[30px] font-semibold text-navy mb-3 tracking-tight">Your workspace is ready.</h2>
            <p className="text-lg text-text-mid leading-7 mb-2">
              Law.ai is configured as <strong className="text-navy">{segment === 'business' ? 'Business workspace' : segment === 'lawyer' ? 'Professional workspace' : 'Personal workspace'}</strong> for <strong className="text-navy">{jurisdictions[0] || 'Kazakhstan'}</strong>.
            </p>
            <p className="text-sm text-text-light leading-7 mb-9">Start with a legal question, upload a contract for review, or explore the document library.</p>
            <div className="flex flex-col gap-2.5 max-w-[380px] mx-auto">
              {STARTER_QUESTIONS.map(q => (
                <Link key={q} href="/app/workspace" className="px-4 py-3 bg-[#F8F7F4] border border-border rounded-lg text-sm text-text-mid text-left hover:border-gold hover:text-navy transition-colors">{q}</Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nav buttons */}
      <div className="w-full max-w-[580px] flex justify-between items-center mt-5 relative z-10">
        <button onClick={() => setStep(s => Math.max(0, s-1))} className={cn('inline-flex items-center gap-1.5 px-5 py-2.5 rounded text-md text-text-mid font-medium', step === 0 ? 'invisible' : '')}>
          ← Back
        </button>
        <span className="text-sm text-text-light">Step {step + 1} of {totalSteps}</span>
        {step < totalSteps - 1 ? (
          <button onClick={() => setStep(s => Math.min(totalSteps-1, s+1))} className="btn-gold px-7 py-2.5">Continue →</button>
        ) : (
          <Link href="/app/workspace" className="btn-gold px-7 py-2.5">Open workspace →</Link>
        )}
      </div>
    </div>
  )
}
