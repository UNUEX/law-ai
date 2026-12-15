import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'

const PILLS = ['AI Legal Chat','Document Analysis','Contract Generation','Precedent Search','Law Citations','Team Workspace','Analytics Dashboard','Jurisdiction Tags','Risk Assessment','Case Management']

function ChatPreview() {
  return (
    <div className="bg-navy rounded-2xl overflow-hidden shadow-hero">
      <div className="px-5 py-4 border-b border-white/10 flex items-center gap-2.5">
        <div className="w-8 h-8 bg-gold/15 rounded flex items-center justify-center">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round"><rect x="11" y="2" width="2" height="20" rx="1"/><line x1="5" y1="9" x2="19" y2="9"/><path d="M3 14 Q6 18 9 14"/><path d="M15 14 Q18 18 21 14"/><path d="M9 22h6"/></svg>
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Law.ai Assistant</div>
          <div className="text-xs text-success flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-sm bg-success inline-block"/>Online · KZ Law</div>
        </div>
      </div>
      <div className="p-6 flex flex-col gap-3.5">
        <div className="bg-white/[0.08] rounded-[4px_12px_12px_12px] px-4 py-3 text-sm text-white/85 leading-7 max-w-[320px]">
          Under Art. 113 of the Labor Code RK, your employer must pay wages at least once per month. A delay exceeding 15 days entitles you to 0.5% compensation per day.
        </div>
        <div className="bg-gold/[0.12] border-l-[3px] border-gold px-4 py-3 rounded-r-lg">
          <div className="text-2xs font-bold text-gold uppercase tracking-widest mb-1.5">Labor Code RK · Art. 113</div>
          <div className="text-xs text-white/70 leading-relaxed">Wages must be paid no less than once per month. Delay of 15+ days: 0.5% daily compensation on arrears.</div>
        </div>
        <div className="flex gap-2">
          <div className="px-3 py-1.5 bg-gold/90 rounded text-xs font-semibold text-navy">Draft demand letter</div>
          <div className="px-3 py-1.5 bg-white/[0.08] border border-white/10 rounded text-xs text-white/60">Find precedents</div>
        </div>
      </div>
    </div>
  )
}

function RiskPreview() {
  return (
    <div className="bg-[#FAFAF8] border border-border rounded-2xl overflow-hidden shadow-card">
      <div className="px-5 py-4 border-b border-border bg-white flex justify-between items-center">
        <div className="text-sm font-semibold text-navy">Lease agreement v3.pdf</div>
        <div className="flex gap-1">
          {([['#C94C4C','2 High'],['#C9854C','1 Med'],['#1E8C6E','1 OK']] as const).map(([c,l])=>(
            <span key={l} className="text-2xs px-2 py-0.5 rounded-full font-bold" style={{background:`${c}18`,color:c}}>{l}</span>
          ))}
        </div>
      </div>
      <div className="px-5 py-4 bg-white border-b border-border">
        <div className="flex justify-between mb-2">
          <span className="text-xs font-medium text-text-mid">Risk score</span>
          <span className="text-xs font-bold" style={{color:'#C9854C'}}>62 / 100 — Moderate</span>
        </div>
        <div className="relative h-2 rounded-full" style={{background:'linear-gradient(to right,#1E8C6E,#C9A84C 50%,#C94C4C)'}}>
          <div className="absolute w-4 h-4 rounded-full bg-white border-[2.5px] top-1/2 shadow-sm" style={{borderColor:'#C9854C',left:'62%',transform:'translate(-50%,-50%)'}}/>
        </div>
      </div>
      <div className="p-3">
        {([['high','§ 8.2','Unrestricted liability clause'],['medium','§ 11.4','Vague termination trigger'],['low','§ 14','IP ownership — favorable']] as const).map(([risk,para,title])=>{
          const colors = {high:'#C94C4C',medium:'#C9854C',low:'#1E8C6E'} as const
          const bgs = {high:'#FBE8E8',medium:'#FBF0E8',low:'#E8F5F1'} as const
          const c = colors[risk], bg = bgs[risk]
          return (
            <div key={para} className="flex gap-2.5 items-center p-2.5 rounded-lg mb-1.5" style={{border:`1px solid ${c}22`,background:bg}}>
              <div className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0" style={{background:`${c}18`}}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round">
                  {risk==='low'?<polyline points="20,6 9,17 4,12"/>:<><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>}
                </svg>
              </div>
              <div>
                <div className="flex gap-2 items-center">
                  <span className="text-2xs font-bold text-text-light font-mono">{para}</span>
                  <span className="text-2xs px-1.5 py-px rounded font-bold uppercase" style={{background:`${c}18`,color:c}}>{risk}</span>
                </div>
                <div className="text-xs font-medium text-navy mt-0.5">{title}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function DocPreview() {
  return (
    <div className="bg-white border border-border rounded-2xl p-8 shadow-card">
      <div className="text-xs font-bold text-text-light uppercase tracking-widest mb-5">Generated document</div>
      <div className="font-serif text-xl font-bold text-navy text-center mb-2 pb-4 border-b border-border">EMPLOYMENT AGREEMENT</div>
      <div className="text-sm text-text-mid text-center mb-6">Almaty, Republic of Kazakhstan · May 2, 2026</div>
      <div className="text-sm text-text leading-7 mb-4">This Employment Agreement is entered into by and between <strong>Tech Horizons LLP</strong> (&ldquo;Employer&rdquo;) and <strong>Aliya Bekova</strong> (&ldquo;Employee&rdquo;) in accordance with the Labor Code of the Republic of Kazakhstan.</div>
      <div className="bg-gold-bg border-l-[3px] border-gold px-4 py-3 rounded-r-lg mb-5">
        <div className="text-2xs font-bold text-gold-muted uppercase tracking-widest mb-1">Compliance note</div>
        <div className="text-xs text-text-mid">Drafted in compliance with Arts. 24, 27, 33 of the Labor Code RK (2026 revision)</div>
      </div>
      <div className="flex gap-2">
        <div className="flex-1 py-2.5 rounded bg-navy text-white text-xs font-semibold text-center cursor-pointer">Download PDF</div>
        <div className="flex-1 py-2.5 rounded border border-border text-text-mid text-xs font-medium text-center cursor-pointer">Edit in chat</div>
      </div>
    </div>
  )
}

function PrecedentPreview() {
  return (
    <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-card">
      <div className="px-5 py-4 border-b border-border flex items-center gap-2.5 bg-[#FAFAF8]">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8A8AA0" strokeWidth="1.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <span className="text-sm text-text-light">wage delay employer liability Kazakhstan</span>
      </div>
      {[{id:'4-09/2022',court:'Supreme Court of KZ',year:'2022',outcome:'Plaintiff',title:'Unpaid wages recovery — penalty interest awarded',rel:'High'},{id:'2-15/2021',court:'Almaty City Court',year:'2021',outcome:'Plaintiff',title:'Wage delay + moral damages claim',rel:'High'},{id:'7-03/2023',court:'Appeals Court KZ',year:'2023',outcome:'Partial',title:'Constructive dismissal due to wage delay',rel:'Med'}].map(p=>(
        <div key={p.id} className="px-5 py-4 border-b border-border last:border-0">
          <div className="flex justify-between items-start mb-1.5">
            <span className="text-xs text-text-light font-mono">{p.id} · {p.court}</span>
            <div className="flex gap-1.5">
              <span className="text-2xs bg-[#E8F5F1] text-[#1E8C6E] px-1.5 py-px rounded font-bold">{p.outcome}</span>
              <span className="text-2xs bg-gold-bg text-gold-muted px-1.5 py-px rounded font-bold">{p.rel} rel.</span>
            </div>
          </div>
          <div className="text-sm font-medium text-navy">{p.title}</div>
          <div className="text-xs text-text-light mt-1">{p.year}</div>
        </div>
      ))}
    </div>
  )
}

export default function FeaturesPage() {
  const sections = [
    { badge:'Core feature', title:'AI Legal Chat with cited answers', desc:'Ask any legal question in plain language. Law.ai searches the full Kazakhstani legal database in real time and delivers answers with exact article references — not vague summaries.', bullets:['Answers cite exact article numbers and codes','Pulls current court precedents automatically','Suggests next steps and documents to generate','Supports follow-up questions in the same thread'], cta:{label:'Try it free →',href:'/signup',variant:'gold'}, preview:<ChatPreview/>, reverse:false },
    { badge:'Document tools', title:'Contract analysis with risk scoring', desc:'Upload any contract, lease, NDA, or legal document. Law.ai highlights every risky clause, explains what it means in plain language, and suggests legally sound fixes.', bullets:['Risk score from 0–100 with traffic-light indicators','Clause-by-clause annotations with article references','One-click fix suggestions grounded in Civil Code RK','Supports PDF, DOCX, and plain text input'], cta:{label:'See it in action →',href:'/documents',variant:'outline'}, preview:<RiskPreview/>, reverse:true },
    { badge:'Generate', title:'Legal documents, generated in minutes', desc:'Stop starting from scratch. Law.ai generates legally sound contracts, claims, applications, and notices — tailored to your situation and compliant with Kazakhstani law.', pills:['Employment contracts','Lease agreements','Demand letters','NDA templates','Court claims','Business registration docs','Power of attorney','Termination letters'], cta:{label:'Generate a document free →',href:'/signup',variant:'gold'}, preview:<DocPreview/>, reverse:false },
    { badge:'Research', title:'Precedent search across court decisions', desc:'Law.ai searches thousands of Supreme Court and appellate decisions to find precedents directly relevant to your case — no legal database subscription required.', bullets:['Supreme Court of Kazakhstan database','Filters by year, court, outcome, and legal area','AI summarizes the relevance to your case','Export citations in standard legal format'], cta:{label:'Search precedents →',href:'/signup',variant:'gold'}, preview:<PrecedentPreview/>, reverse:true },
  ]

  return (
    <>
      <section className="px-15 pt-20 pb-15 max-w-[1320px] mx-auto text-center">
        <Badge className="mb-5">Everything you need</Badge>
        <h1 className="font-serif text-[58px] font-semibold text-navy leading-[1.1] tracking-tight mb-6">One platform for every<br/>legal challenge.</h1>
        <p className="text-xl text-text-mid max-w-[580px] mx-auto mb-10 leading-7">From a quick question about your rights to deep document analysis — Law.ai covers the full legal workflow, grounded in Kazakhstani law.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/signup" className="btn-gold text-lg px-7 py-3">Start for free</Link>
          <Link href="/pricing" className="btn-outline text-lg px-7 py-3">See pricing →</Link>
        </div>
      </section>

      <div className="px-15 pb-15 max-w-[1320px] mx-auto">
        <div className="flex flex-wrap gap-2 justify-center">
          {PILLS.map(p=><span key={p} className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-border text-sm font-medium text-text-mid">{p}</span>)}
        </div>
      </div>

      <div className="px-20 pb-20 max-w-[1320px] mx-auto">
        {sections.map((s,i)=>(
          <div key={s.title} className={`grid grid-cols-2 gap-20 items-center py-20 ${i<sections.length-1?'border-b border-border':''}`} style={s.reverse?{direction:'rtl'}:{}}>
            <div style={s.reverse?{direction:'ltr'}:{}}>
              <Badge className="mb-5">{s.badge}</Badge>
              <h2 className="font-serif text-[38px] font-semibold text-navy leading-[1.2] mb-4 tracking-tight">{s.title}</h2>
              <p className="text-lg text-text-mid leading-[1.8] mb-6">{s.desc}</p>
              {'bullets' in s && s.bullets && (
                <ul className="flex flex-col gap-2.5 mb-8">
                  {s.bullets.map(b=><li key={b} className="flex gap-2.5 items-start"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E8C6E" strokeWidth="2.5" strokeLinecap="round" className="flex-shrink-0 mt-0.5"><polyline points="20,6 9,17 4,12"/></svg><span className="text-md text-text-mid">{b}</span></li>)}
                </ul>
              )}
              {'pills' in s && s.pills && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {s.pills.map(p=><span key={p} className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-border text-sm font-medium text-text-mid">{p}</span>)}
                </div>
              )}
              <Link href={s.cta.href} className={s.cta.variant==='gold'?'btn-gold':'btn-outline'}>{s.cta.label}</Link>
            </div>
            <div style={s.reverse?{direction:'ltr'}:{}}>{s.preview}</div>
          </div>
        ))}
      </div>

      <section className="px-15 py-20 bg-navy text-center">
        <div className="max-w-[560px] mx-auto">
          <h2 className="font-serif text-[42px] font-semibold text-white tracking-tight mb-4">All of this, free for 14 days.</h2>
          <p className="text-xl text-white/50 mb-9 leading-7">No credit card. No legal jargon. Just clear answers to your legal questions.</p>
          <Link href="/signup" className="btn-gold text-lg px-8 py-3">Start your free trial →</Link>
        </div>
      </section>
    </>
  )
}
