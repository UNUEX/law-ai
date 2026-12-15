import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'
import { FaqItem } from '@/components/features/FaqItem'
import { FeatureTabs } from '@/components/features/FeatureTabs'

function HeroChatMockup() {
  return (
    <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E8E6E1', overflow: 'hidden', boxShadow: '0 24px 64px rgba(15,22,41,0.10)' }}>
      <div style={{ padding: '14px 18px', borderBottom: '1px solid #E8E6E1', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, background: '#FAF5E8', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="15" height="15" viewBox="0 0 28 28" fill="none">
            <rect x="13" y="4" width="2" height="18" rx="1" fill="#C9A84C" />
            <rect x="7" y="10" width="14" height="1.5" rx="0.75" fill="#C9A84C" />
            <circle cx="14" cy="4" r="2.5" fill="#C9A84C" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#0F1629' }}>Law.ai Assistant</div>
          <div style={{ fontSize: 11, color: '#1E8C6E', display: 'flex', gap: 4, alignItems: 'center' }}>
            <span style={{ width: 5, height: 5, borderRadius: 3, background: '#1E8C6E', display: 'inline-block' }} />
            Active · Kazakhstan Civil Code
          </div>
        </div>
      </div>
      <div style={{ padding: 20, background: '#FAFAF8', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: '#0F1629', color: '#fff', padding: '11px 15px', borderRadius: '12px 12px 4px 12px', fontSize: 13.5, maxWidth: 300, lineHeight: 1.7 }}>
            My employer hasn&apos;t paid my salary for 2 months. What are my rights?
          </div>
        </div>
        <div style={{ maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: '#fff', border: '1px solid #E8E6E1', padding: '13px 15px', borderRadius: '4px 12px 12px 12px', fontSize: 13.5, lineHeight: 1.7, color: '#1A1A2E' }}>
            Under Kazakhstani labor law, you have clear remedies. Your employer is in breach of <strong>Article 113 of the Labor Code</strong>.
          </div>
          <div style={{ background: '#FAF5E8', borderLeft: '3px solid #C9A84C', padding: '12px 15px', borderRadius: '0 8px 8px 0' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#A8893A', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>Labor Code RK · Art. 113</div>
            <div style={{ fontSize: 12.5, color: '#1A1A2E', lineHeight: 1.65 }}>Wages must be paid at least once per month. Delay of 15+ days: employee entitled to 0.5% daily compensation on arrears.</div>
          </div>
          <div style={{ display: 'flex', gap: 7 }}>
            <Link href="/app/workspace" style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 6, background: '#0F1629', color: '#fff', fontSize: 11.5, fontWeight: 600, textDecoration: 'none' }}>Draft a claim</Link>
            <Link href="/app/workspace" style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 6, background: '#fff', color: '#4A4A6A', border: '1px solid #E8E6E1', fontSize: 11.5, textDecoration: 'none' }}>Find precedents</Link>
          </div>
        </div>
      </div>
      <div style={{ padding: '10px 14px', borderTop: '1px solid #E8E6E1', display: 'flex', gap: 8, alignItems: 'center', background: '#fff' }}>
        <div style={{ flex: 1, background: '#F8F7F4', border: '1px solid #E8E6E1', borderRadius: 7, padding: '8px 12px', fontSize: 12.5, color: '#8A8AA0' }}>Ask about your legal situation...</div>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: '#C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0F1629" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22,2 15,22 11,13 2,9 22,2" /></svg>
        </div>
      </div>
    </div>
  )
}

const STATS = [
  { value: '12,400+', label: 'Consultations given' },
  { value: '340+', label: 'Law firms using' },
  { value: '98.2%', label: 'Accuracy rate' },
  { value: '<3s', label: 'Response time' },
]

const HOW_STEPS = [
  { n: '01', icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', title: 'Describe your situation', desc: 'Type in plain language — no legal jargon required.', href: '/app/workspace' },
  { n: '02', icon: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>', title: 'AI analyzes the law', desc: 'Our model searches the full KZ legal database in real time.', href: '/features' },
  { n: '03', icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', title: 'Cited answer delivered', desc: 'Receive a clear response with exact article references.', href: '/features' },
  { n: '04', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>', title: 'Take action', desc: 'Generate documents, find precedents, or book a lawyer.', href: '/app/workspace' },
]

const TESTIMONIALS = [
  { name: 'Aliya Bekova', role: 'Head of Legal, FinTech KZ', text: 'Law.ai cut our contract review time from 3 days to 4 hours. The citations are precise — always with article numbers.', av: 'A' },
  { name: 'Dmitri Volkov', role: 'Solo entrepreneur', text: "As someone without a legal background, I finally understand what I'm signing. It explained my lease in plain language.", av: 'D' },
  { name: 'Mira Seitkali', role: 'Partner, Seitkali & Partners', text: 'We use it for preliminary case analysis. The precedent search alone saves our junior associates hours each week.', av: 'M' },
]

const PLANS = [
  { name: 'Personal', price: '₸4,990', per: '/month', desc: 'For individuals navigating personal legal questions.', features: ['50 AI consultations/month', 'Document analysis (5/month)', 'Contract templates', 'KZ jurisdiction'], featured: false, cta: 'Get started', href: '/signup' },
  { name: 'Professional', price: '₸14,990', per: '/month', desc: 'For lawyers and power users needing full access.', features: ['Unlimited consultations', 'Unlimited document analysis', 'Precedent search', 'All jurisdictions', 'Priority support'], featured: true, cta: 'Get started', href: '/signup' },
  { name: 'Business', price: 'Custom', per: '', desc: 'For law firms and legal teams.', features: ['Everything in Professional', 'Up to 50 team members', 'Analytics dashboard', 'API access', 'Dedicated support'], featured: false, cta: 'Contact sales', href: '/for-business' },
]

const FAQS = [
  { q: 'Is Law.ai a replacement for a lawyer?', a: 'No. Law.ai is an AI research assistant. It helps you understand laws and documents — but for complex matters, always consult a qualified attorney.' },
  { q: 'Which jurisdictions are supported?', a: 'Kazakhstan (civil, corporate, labor, family law) is fully supported. International law support is in beta.' },
  { q: 'How current is the legal database?', a: 'Our database is updated daily with the latest Kazakhstani legislation and court decisions.' },
  { q: 'Is my data secure?', a: 'Yes. All documents are encrypted at rest (AES-256) and in transit (TLS 1.3). We never train on your data without explicit consent.' },
  { q: 'Can I use Law.ai for my team?', a: 'Yes — the Business plan supports up to 50 team members with shared workspaces, analytics, and role-based access.' },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section style={{ padding: '96px 60px 80px', maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
        <div>
          <Badge style={{ marginBottom: 24, display: 'inline-flex' }}>Kazakhstan Law · KZ &amp; International</Badge>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 62, fontWeight: 600, color: '#0F1629', lineHeight: 1.08, marginBottom: 24, letterSpacing: '-1.5px' }}>
            Your AI legal<br />counsel, always<br /><span style={{ color: '#C9A84C' }}>on call.</span>
          </h1>
          <p style={{ fontSize: 18, color: '#4A4A6A', lineHeight: 1.75, marginBottom: 40, maxWidth: 460 }}>
            Ask legal questions, analyze contracts, generate documents — all grounded in Kazakhstani law, with exact article citations.
          </p>
          <div style={{ display: 'flex', gap: 12, marginBottom: 48 }}>
            <Link href="/signup" className="btn-gold" style={{ fontSize: 15, padding: '13px 28px' }}>Start for free</Link>
            <Link href="/features" className="btn-outline" style={{ fontSize: 15, padding: '12px 26px' }}>See how it works</Link>
          </div>
          <div style={{ display: 'flex', gap: 32 }}>
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: '#0F1629' }}>{value}</div>
                <div style={{ fontSize: 12, color: '#8A8AA0', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <HeroChatMockup />
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '96px 60px', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <Badge style={{ marginBottom: 16, display: 'inline-flex' }}>Process</Badge>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 44, fontWeight: 600, color: '#0F1629', letterSpacing: '-0.5px' }}>How Law.ai works</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 2, background: '#E8E6E1', borderRadius: 16, overflow: 'hidden' }}>
          {HOW_STEPS.map(step => (
            <Link key={step.n} href={step.href} style={{ background: '#fff', padding: '40px 32px', textDecoration: 'none', display: 'block' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#C9A84C', letterSpacing: 1, marginBottom: 20 }}>{step.n}</div>
              <div style={{ width: 40, height: 40, background: '#FAF5E8', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: step.icon }} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, fontWeight: 600, color: '#0F1629', marginBottom: 9 }}>{step.title}</h3>
              <p style={{ fontSize: 14, color: '#4A4A6A', lineHeight: 1.7 }}>{step.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURES TABS */}
      <FeatureTabs />

      {/* TESTIMONIALS */}
      <section style={{ padding: '96px 60px', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 44, fontWeight: 600, color: '#0F1629', letterSpacing: '-0.5px' }}>What people say</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22 }}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 14, padding: '30px 26px' }}>
              <div style={{ display: 'flex', gap: 3, marginBottom: 18 }}>
                {[1,2,3,4,5].map(i => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#C9A84C" stroke="#C9A84C" strokeWidth="0.5"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" /></svg>
                ))}
              </div>
              <p style={{ fontSize: 15, color: '#1A1A2E', lineHeight: 1.8, marginBottom: 22 }}>&ldquo;{t.text}&rdquo;</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                <div style={{ width: 36, height: 36, borderRadius: 18, background: '#1C2333', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 14 }}>{t.av}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#0F1629' }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: '#8A8AA0' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section style={{ padding: '60px 60px 96px', background: '#F4F3F0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <Badge style={{ marginBottom: 16, display: 'inline-flex' }}>Pricing</Badge>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 44, fontWeight: 600, color: '#0F1629', letterSpacing: '-0.5px' }}>Simple, transparent plans</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>
            {PLANS.map(plan => (
              <div key={plan.name} style={{ position: 'relative', borderRadius: 16, padding: '36px 30px', background: plan.featured ? '#0F1629' : '#fff', border: plan.featured ? 'none' : '1px solid #E8E6E1' }}>
                {plan.featured && (
                  <div style={{ position: 'absolute', top: -11, left: '50%', transform: 'translateX(-50%)', background: '#C9A84C', color: '#0F1629', fontSize: 10, fontWeight: 700, padding: '3px 12px', borderRadius: 10, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>Most popular</div>
                )}
                <div style={{ fontSize: 13, fontWeight: 600, color: plan.featured ? '#C9A84C' : '#4A4A6A', marginBottom: 10 }}>{plan.name}</div>
                <div style={{ marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 38, fontWeight: 700, color: plan.featured ? '#fff' : '#0F1629' }}>{plan.price}</span>
                  <span style={{ fontSize: 13, color: plan.featured ? 'rgba(255,255,255,0.4)' : '#8A8AA0' }}>{plan.per}</span>
                </div>
                <p style={{ fontSize: 13, color: plan.featured ? 'rgba(255,255,255,0.5)' : '#4A4A6A', marginBottom: 24, lineHeight: 1.5, minHeight: 40 }}>{plan.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 24 }}>
                  {plan.features.map(f => (
                    <div key={f} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={plan.featured ? '#C9A84C' : '#1E8C6E'} strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 2 }}><polyline points="20,6 9,17 4,12" /></svg>
                      <span style={{ fontSize: 13, color: plan.featured ? 'rgba(255,255,255,0.7)' : '#4A4A6A' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link href={plan.href} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 11, borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: 'none', background: plan.featured ? '#C9A84C' : 'transparent', color: plan.featured ? '#0F1629' : '#0F1629', border: plan.featured ? 'none' : '1.5px solid #D4D0C8' }}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 20 }}>
            <Link href="/pricing" style={{ fontSize: 14, color: '#4A4A6A', fontWeight: 500, textDecoration: 'none' }}>See full pricing &amp; feature comparison →</Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '80px 60px', maxWidth: 760, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 42, fontWeight: 600, color: '#0F1629', letterSpacing: '-0.5px' }}>Common questions</h2>
        </div>
        <div style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 12, overflow: 'hidden' }}>
          {FAQS.map((faq, i) => (
            <FaqItem key={i} question={faq.q} answer={faq.a} isLast={i === FAQS.length - 1} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 60px', background: '#0F1629', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 44, fontWeight: 600, color: '#fff', letterSpacing: '-0.5px', marginBottom: 18 }}>
            Legal clarity,<br /><span style={{ color: '#C9A84C' }}>starting today.</span>
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', marginBottom: 36, lineHeight: 1.7 }}>Free for 14 days. No credit card required.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Link href="/signup" className="btn-gold" style={{ fontSize: 15, padding: '13px 32px' }}>Start free trial</Link>
            <Link href="/for-business" style={{ display: 'inline-flex', alignItems: 'center', padding: '12px 26px', borderRadius: 8, background: 'transparent', color: 'rgba(255,255,255,0.6)', border: '1.5px solid rgba(255,255,255,0.15)', fontSize: 15, fontWeight: 500, textDecoration: 'none' }}>Talk to sales</Link>
          </div>
        </div>
      </section>
    </>
  )
}
