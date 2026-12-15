'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'

const USE_CASES = [
  {icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>',title:'Contract review at scale',desc:'Review hundreds of contracts per month with AI that flags every risky clause, suggests fixes, and tracks changes across versions.'},
  {icon:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',title:'Legal research in seconds',desc:'Replace hours of manual research with AI that searches the full Kazakhstani legal database and surfaces relevant precedents instantly.'},
  {icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',title:'Team collaboration',desc:'Share cases, documents and research across your legal team with role-based access, version control, and shared workspaces.'},
  {icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',title:'Compliance monitoring',desc:'Continuous monitoring of regulatory changes affecting your business, with instant alerts and compliance checklists.'},
  {icon:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',title:'Analytics & reporting',desc:'Track team efficiency, case load, document volumes, and legal spend in a unified dashboard.'},
  {icon:'<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',title:'API & integrations',desc:'Connect Law.ai to your existing document management systems, CRM, or internal tools via our REST API.'},
]

const SECURITY = [
  {icon:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',title:'End-to-end encryption',desc:'All documents encrypted at rest (AES-256) and in transit (TLS 1.3).'},
  {icon:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',title:'GDPR & KZ data laws',desc:'Full compliance with Kazakhstan personal data law and GDPR for international operations.'},
  {icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',title:'Role-based access',desc:'Fine-grained permissions — control who can read, edit, or share each document or case.'},
  {icon:'<polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>',title:'Audit logs',desc:'Full activity log for compliance and internal review. Export in standard formats.'},
]

export default function ForBusinessPage() {
  return (
    <>
      {/* Hero — dark */}
      <section className="bg-navy py-24 px-20 relative overflow-hidden">
        <div className="absolute -top-[150px] -right-[150px] w-[700px] h-[700px] rounded-full pointer-events-none" style={{background:'radial-gradient(circle,rgba(201,168,76,0.06) 0%,transparent 70%)'}}/>
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 gap-20 items-center">
          <div>
            <Badge className="mb-6 bg-gold/10 text-gold border-0">Law.ai for Business</Badge>
            <h1 className="font-serif text-[54px] font-semibold text-white leading-[1.1] tracking-tight mb-6">Your legal team,<br/><span className="text-gold">multiplied by AI.</span></h1>
            <p className="text-xl text-white/55 leading-[1.8] mb-10 max-w-[480px]">Law.ai Business gives your team a unified workspace for legal research, contract review, and compliance — at a fraction of traditional outside counsel costs.</p>
            <div className="flex gap-3 flex-wrap">
              <Link href="#contact" className="btn-gold text-lg px-7 py-3">Talk to sales</Link>
              <Link href="/signup" className="inline-flex items-center gap-2 px-6 py-3 rounded bg-white/[0.06] border border-white/10 text-white/70 text-lg font-medium hover:bg-white/10 transition-colors">Start free trial</Link>
            </div>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[['₸2.4M+','Avg. annual savings per team of 10'],['340+','Law firms & legal teams'],['98.2%','Answer accuracy rate'],['<3s','Response time, every query']].map(([v,l])=>(
              <div key={l} className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-6">
                <div className="font-serif text-[36px] font-bold text-white mb-2">{v}</div>
                <div className="text-sm text-white/45 leading-snug">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Use cases */}
      <section className="px-20 py-24 max-w-[1320px] mx-auto">
        <div className="text-center mb-15">
          <Badge className="mb-4">Use cases</Badge>
          <h2 className="font-serif text-6xl font-semibold text-navy tracking-tight">Built for every legal workflow</h2>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {USE_CASES.map(u=>(
            <div key={u.title} className="bg-white border border-border rounded-xl p-7 hover:shadow-card-hover transition-shadow">
              <div className="w-11 h-11 bg-gold-bg rounded-md flex items-center justify-center mb-5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html:u.icon}}/>
              </div>
              <h3 className="font-serif text-xl font-semibold text-navy mb-2.5">{u.title}</h3>
              <p className="text-md text-text-mid leading-7">{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROI */}
      <section className="px-20 py-20 bg-navy">
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 gap-20 items-center">
          <div>
            <Badge className="mb-6 bg-gold/10 text-gold border-0">ROI calculator</Badge>
            <h2 className="font-serif text-[42px] font-semibold text-white leading-[1.2] mb-6 tracking-tight">See your cost savings</h2>
            <p className="text-xl text-white/50 leading-[1.8] mb-8">A typical Business team of 10 saves over ₸2.4 million annually compared to equivalent outside counsel hours.</p>
            <div className="flex flex-col gap-4">
              {[['Avg. outside counsel rate (KZ)','₸85,000 / hour'],['Hours saved per team member/month','~12 hours'],['Annual savings (team of 10)','₸2.4M+'],['Law.ai Business cost','From ₸149,900/month']].map(([k,v])=>(
                <div key={k} className="flex justify-between items-center py-3 border-b border-white/[0.08]">
                  <span className="text-md text-white/50">{k}</span>
                  <span className="text-md font-semibold text-white">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-8">
            <h3 className="font-serif text-2xl font-semibold text-white mb-6">What teams say</h3>
            {[{quote:'"Law.ai cut our contract review time from 3 days to 4 hours. The citations are always precise."',name:'Aliya Bekova',role:'Head of Legal, FinTech KZ'},{quote:'"The precedent search alone saves our junior associates hours each week."',name:'Mira Seitkali',role:'Partner, Seitkali & Partners'}].map(t=>(
              <div key={t.name} className="mb-6 last:mb-0">
                <p className="text-md text-white/65 leading-7 mb-3 italic">{t.quote}</p>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-navy-mid flex items-center justify-center font-serif font-bold text-sm text-white">{t.name[0]}</div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="px-20 py-24 max-w-[1100px] mx-auto">
        <div className="text-center mb-14">
          <Badge className="mb-4">Security & compliance</Badge>
          <h2 className="font-serif text-6xl font-semibold text-navy tracking-tight">Enterprise-grade security</h2>
          <p className="text-xl text-text-mid max-w-[500px] mx-auto mt-4 leading-7">Your legal data is sensitive. We treat it accordingly.</p>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {SECURITY.map(s=>(
            <div key={s.title} className="text-center">
              <div className="w-12 h-12 bg-gold-bg rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html:s.icon}}/>
              </div>
              <h3 className="font-serif text-xl font-semibold text-navy mb-2">{s.title}</h3>
              <p className="text-sm text-text-mid leading-6">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact form */}
      <section id="contact" className="px-20 py-20 bg-[#F4F3F0]">
        <div className="max-w-[900px] mx-auto grid grid-cols-2 gap-20 items-start">
          <div>
            <Badge className="mb-5">Contact sales</Badge>
            <h2 className="font-serif text-[40px] font-semibold text-navy mb-4 tracking-tight">{"Let's talk about your team."}</h2>
            <p className="text-lg text-text-mid leading-[1.8] mb-8">Tell us about your legal team&apos;s needs and we&apos;ll build a custom package. We respond within 24 hours.</p>
            <div className="flex flex-col gap-3.5">
              {[['clock','Response within 24 hours'],['users','Custom pricing for your team size'],['shield','Free security review & compliance call']].map(([ic,t])=>(
                <div key={t} className="flex gap-3 items-center">
                  <div className="w-9 h-9 rounded bg-gold-bg border border-gold-light flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round">
                      {ic==='clock'&&<><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></>}
                      {ic==='users'&&<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>}
                      {ic==='shield'&&<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>}
                    </svg>
                  </div>
                  <span className="text-md text-text-mid">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-border rounded-2xl p-8">
            <form className="flex flex-col gap-4" onSubmit={e=>e.preventDefault()}>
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
                <label className="text-sm font-medium text-text-mid">Company</label>
                <input type="text" placeholder="Law firm or company name" className="px-3.5 py-2.5 border border-border rounded text-md outline-none focus:border-gold transition-colors"/>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-text-mid">Team size</label>
                <select className="px-3.5 py-2.5 border border-border rounded text-md outline-none focus:border-gold transition-colors bg-white">
                  <option>2–5 people</option>
                  <option>6–15 people</option>
                  <option>16–50 people</option>
                  <option>50+ people</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-text-mid">Message</label>
                <textarea rows={3} placeholder="Tell us about your needs..." className="px-3.5 py-2.5 border border-border rounded text-md outline-none focus:border-gold transition-colors resize-none font-sans"/>
              </div>
              <button type="submit" className="btn-gold w-full py-3 mt-2">Send message →</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
