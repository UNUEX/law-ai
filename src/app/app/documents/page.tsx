'use client'

import { useState } from 'react'
import Link from 'next/link'

const DOCS = [
  {name:'Lease agreement v3.pdf',active:true,risk:'medium'},
  {name:'NDA — Kaspi Bank.pdf',active:false,risk:'low'},
  {name:'Service contract 2026.pdf',active:false,risk:'high'},
  {name:'Employment agreement.pdf',active:false,risk:'low'},
]

const ANNOTATIONS = [
  {risk:'high',para:'§ 8.2',title:'Unrestricted liability clause',desc:'The Contractor assumes full and unlimited liability for any and all damages arising from or related to the performance of services under this Agreement, including indirect, consequential, and incidental damages, without limitation.'},
  {risk:'medium',para:'§ 11.4',title:'Vague termination trigger',desc:'Either party may terminate this agreement with 5 days notice if "material circumstances" change, without further definition of what constitutes material circumstances.'},
  {risk:'low',para:'§ 14',title:'IP ownership — favorable',desc:'All intellectual property created under this Agreement is owned by the Client, which is standard and favorable for the contracting party.'},
]

export default function DocumentsPage() {
  const [activeDoc, setActiveDoc] = useState(0)
  const [activeAnnotation, setActiveAnnotation] = useState<number|null>(0)

  const riskColor = (r: string) => r==='high'?'#C94C4C':r==='medium'?'#C9854C':'#1E8C6E'
  const riskBg = (r: string) => r==='high'?'#FBE8E8':r==='medium'?'#FBF0E8':'#E8F5F1'

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left: doc list */}
      <aside className="w-[220px] bg-white border-r border-border flex flex-col flex-shrink-0">
        <div className="px-3.5 pt-3.5 pb-2.5 border-b border-border">
          <div className="text-xs font-bold text-text-light uppercase tracking-widest mb-2">Document workspace</div>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {DOCS.map((d,i)=>(
            <div key={d.name} onClick={()=>setActiveDoc(i)} className={`flex items-center gap-2 px-2.5 py-2 rounded-lg mb-1 cursor-pointer border transition-colors ${i===activeDoc?'bg-gold-bg border-gold-light':'border-transparent hover:bg-[#F4F3F0]'}`}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={i===activeDoc?'#A8893A':'#8A8AA0'} strokeWidth="1.5" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>
              <span className={`text-xs truncate flex-1 ${i===activeDoc?'text-navy font-medium':'text-text-mid'}`}>{d.name}</span>
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{background:riskColor(d.risk)}}/>
            </div>
          ))}
          <div className="mt-2 px-2.5 py-2 rounded-lg border-2 border-dashed border-border-mid cursor-pointer flex items-center gap-1.5 hover:border-gold transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#8A8AA0" strokeWidth="1.8" strokeLinecap="round"><polyline points="16,16 12,12 8,16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
            <span className="text-xs text-text-light">Upload document</span>
          </div>
        </div>
        <div className="px-3 py-2.5 border-t border-border">
          <Link href="/app/workspace" className="flex items-center gap-1.5 text-xs text-text-mid hover:text-navy transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#8A8AA0" strokeWidth="1.8" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>Back to chat
          </Link>
        </div>
      </aside>

      {/* Center: doc viewer */}
      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Toolbar */}
        <div className="px-5 py-3 border-b border-border bg-white flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A8AA0" strokeWidth="1.5" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>
            <div>
              <div className="text-md font-semibold text-navy">{DOCS[activeDoc].name}</div>
              <div className="text-xs text-text-light">May 2, 2026 · 14 pages · 1.2 MB</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-white border border-border-mid text-text-mid text-xs font-medium">Export notes</button>
            <Link href="/app/workspace" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-navy text-white text-xs font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>Ask about this doc
            </Link>
          </div>
        </div>

        {/* Doc body */}
        <div className="flex-1 overflow-y-auto px-12 py-8 bg-[#FAFAF8]">
          <div className="max-w-[660px] mx-auto bg-white rounded-xl border border-border p-13 shadow-sm">
            <div className="text-center mb-9">
              <h1 className="font-serif text-xl font-bold text-navy mb-1.5">LEASE AGREEMENT</h1>
              <p className="text-sm text-text-mid">Almaty, Republic of Kazakhstan · January 15, 2026</p>
            </div>
            <div className="text-sm leading-[1.9] text-text">
              <p className="mb-3.5">This Lease Agreement (&ldquo;Agreement&rdquo;) is entered into by and between <strong>Nurlan Bekzhanov</strong> (&ldquo;Landlord&rdquo;) and <strong>Tech Horizons LLP</strong> (&ldquo;Tenant&rdquo;) for the commercial premises at <strong>42 Abai Avenue, Almaty, Kazakhstan</strong>.</p>
              <p className="mb-3.5"><strong>§ 5. Rent & Payment Terms.</strong> Monthly rent shall be KZT 850,000, payable on the 5th of each month. Late payment incurs a penalty of 0.1% per day per Article 293 of the Civil Code RK.</p>

              {/* Highlighted clause - high risk */}
              <div onClick={()=>setActiveAnnotation(0)} className={`border-l-[3px] border-[#C94C4C] px-3.5 py-2.5 rounded-r mb-3 cursor-pointer transition-colors ${activeAnnotation===0?'bg-[#FBE8E8]':'bg-[#FFF0F0] hover:bg-[#FBE8E8]'}`}>
                <p><strong>§ 8.2. Liability.</strong> The Contractor assumes full and unlimited liability for any and all damages arising from or related to the performance of services under this Agreement, including indirect, consequential, and incidental damages, without limitation.</p>
              </div>

              <p className="mb-3.5"><strong>§ 9. Maintenance.</strong> The Tenant shall maintain the premises in good condition and repair. Any structural modifications require written consent of the Landlord.</p>

              {/* Medium risk */}
              <div onClick={()=>setActiveAnnotation(1)} className={`border-l-[3px] border-[#C9854C] px-3.5 py-2.5 rounded-r mb-3 cursor-pointer transition-colors ${activeAnnotation===1?'bg-[#FBF0E8]':'bg-[#FFF7F0] hover:bg-[#FBF0E8]'}`}>
                <p><strong>§ 11.4. Termination.</strong> Either party may terminate this agreement with 5 days notice if &ldquo;material circumstances&rdquo; change, without further definition of what constitutes material circumstances.</p>
              </div>

              {/* Low risk */}
              <div onClick={()=>setActiveAnnotation(2)} className={`border-l-[3px] border-[#1E8C6E] px-3.5 py-2.5 rounded-r mb-3 cursor-pointer transition-colors ${activeAnnotation===2?'bg-[#E8F5F1]':'bg-[#F0FAF6] hover:bg-[#E8F5F1]'}`}>
                <p><strong>§ 14. Intellectual Property.</strong> All intellectual property created under this Agreement is owned by the Client, which aligns with standard practice under Civil Code RK Article 966.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Right: annotations */}
      <aside className="w-[280px] bg-white border-l border-border flex flex-col flex-shrink-0">
        <div className="px-4 py-3.5 border-b border-border">
          <div className="flex justify-between items-center mb-3">
            <div className="text-sm font-semibold text-navy">Risk analysis</div>
            <div className="flex gap-1">
              {[['#C94C4C','2'],['#C9854C','1'],['#1E8C6E','1']].map(([c,n])=>(
                <span key={c} className="text-2xs px-1.5 py-0.5 rounded font-bold" style={{background:`${c}18`,color:c}}>{n}</span>
              ))}
            </div>
          </div>
          {/* Risk meter */}
          <div className="mb-1.5">
            <div className="flex justify-between mb-1.5">
              <span className="text-xs text-text-mid">Risk score</span>
              <span className="text-xs font-bold" style={{color:'#C9854C'}}>62/100 — Moderate</span>
            </div>
            <div className="relative h-2 rounded-full" style={{background:'linear-gradient(to right,#1E8C6E,#C9A84C 50%,#C94C4C)'}}>
              <div className="absolute w-3.5 h-3.5 rounded-full bg-white border-2 top-1/2 shadow-sm" style={{borderColor:'#C9854C',left:'62%',transform:'translate(-50%,-50%)'}}/>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {ANNOTATIONS.map((a,i)=>{
            const c = riskColor(a.risk), bg = riskBg(a.risk)
            return (
              <div key={a.para} onClick={()=>setActiveAnnotation(i)} className={`rounded-lg border-[1.5px] mb-2 cursor-pointer overflow-hidden transition-all ${activeAnnotation===i?'border-current shadow-sm':''}`} style={{borderColor:activeAnnotation===i?c:c+'33'}}>
                <div className="px-3 py-2.5" style={{background:activeAnnotation===i?bg:'transparent'}}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold font-mono text-text-light">{a.para}</span>
                    <span className="text-2xs px-1.5 py-px rounded font-bold uppercase" style={{background:`${c}18`,color:c}}>{a.risk}</span>
                  </div>
                  <div className="text-sm font-medium text-navy mb-1">{a.title}</div>
                  {activeAnnotation===i && <p className="text-xs text-text-mid leading-relaxed mt-1.5">{a.desc}</p>}
                </div>
                {activeAnnotation===i && (
                  <div className="px-3 py-2 border-t" style={{borderColor:`${c}22`,background:`${c}08`}}>
                    <button className="text-xs font-semibold" style={{color:c}}>Suggest fix →</button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </aside>
    </div>
  )
}
