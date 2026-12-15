import Link from 'next/link'

const POSTS = [
  { cat: 'Corporate', catColor: '#0F1629', catBg: '#0F1629', catText: '#fff', title: 'How to register a new business in Kazakhstan in 2026', author: 'Timur A.', date: 'Apr 28, 2026', read: '6 min', excerpt: 'Step-by-step guide to LLP and JSC registration through the eGov portal, notarization requirements, and common pitfalls.' },
  { cat: 'AI & Law', catColor: '#A8893A', catBg: '#FAF5E8', catText: '#A8893A', title: 'How AI is changing legal research in Central Asia', author: 'Editorial Team', date: 'Apr 22, 2026', read: '5 min', excerpt: 'From hours of manual research to seconds. A look at how large language models are reshaping the legal profession.' },
  { cat: 'Family Law', catColor: '#1E8C6E', catBg: '#E8F5F1', catText: '#1E8C6E', title: 'Inheritance rights under Kazakhstani civil law — what you need to know', author: 'D. Volkov', date: 'Apr 18, 2026', read: '7 min', excerpt: 'A plain-language breakdown of Articles 1060–1075 of the Civil Code, intestate succession rules, and how to contest a will.' },
  { cat: 'Labor Law', catColor: '#A8893A', catBg: '#FAF5E8', catText: '#A8893A', title: "Non-compete clauses: what's enforceable in Kazakhstan?", author: 'Mira Seitkali', date: 'Apr 12, 2026', read: '5 min', excerpt: "Courts have split opinions. Here's what the current practice looks like and how to draft a clause that actually holds." },
  { cat: 'Product Updates', catColor: '#4A4A6A', catBg: '#F0EDE8', catText: '#4A4A6A', title: 'Law.ai 2.0: document analysis, team workspaces, and more', author: 'Law.ai Team', date: 'Apr 5, 2026', read: '3 min', excerpt: "We've launched a completely redesigned document analysis engine with risk scoring, one-click fix suggestions, and team collaboration." },
  { cat: 'Corporate', catColor: '#0F1629', catBg: '#0F1629', catText: '#fff', title: 'Understanding shareholder agreements under Kazakhstani law', author: 'Timur A.', date: 'Mar 30, 2026', read: '9 min', excerpt: 'Key provisions, pitfalls, and how Kazakhstani courts have ruled on deadlock, drag-along, and tag-along clauses.' },
]

function LogoMark() {
  return (
    <svg width="48" height="48" viewBox="0 0 28 28" fill="none" style={{ opacity: 0.2 }}>
      <rect x="13" y="4" width="2" height="18" rx="1" fill="#C9A84C" />
      <rect x="7" y="10" width="14" height="1.5" rx="0.75" fill="#C9A84C" />
      <circle cx="14" cy="4" r="2.5" fill="#C9A84C" />
      <path d="M4 14 Q7 18 10 14" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M18 14 Q21 18 24 14" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export default function BlogPage() {
  return (
    <>
      {/* Header */}
      <section style={{ padding: '72px 80px 48px', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 52, fontWeight: 600, color: '#0F1629', letterSpacing: '-1px', marginBottom: 12 }}>Law.ai Journal</h1>
            <p style={{ fontSize: 16, color: '#4A4A6A', maxWidth: 480, lineHeight: 1.7 }}>Legal insight, product news, and practical guides for navigating Kazakhstani law.</p>
          </div>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {['All', 'Labor Law', 'Corporate', 'Family Law', 'AI & Law', 'Product Updates'].map((t, i) => (
              <button key={t} style={{ padding: '7px 16px', borderRadius: 20, border: i === 0 ? '1.5px solid #C9A84C' : '1.5px solid #E8E6E1', background: i === 0 ? '#FAF5E8' : '#fff', fontSize: 13, fontWeight: 500, color: i === 0 ? '#0F1629' : '#4A4A6A', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>{t}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured post */}
      <section style={{ padding: '0 80px 48px', maxWidth: 1320, margin: '0 auto' }}>
        <Link href="/blog/wage-rights" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#0F1629', borderRadius: 20, overflow: 'hidden', textDecoration: 'none' }}>
          <div style={{ padding: 52 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', background: '#FAF5E8', color: '#A8893A' }}>Labor Law</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600, background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)' }}>Featured</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 34, fontWeight: 600, color: '#fff', lineHeight: 1.3, marginBottom: 18, letterSpacing: '-0.3px' }}>Your rights when your employer stops paying wages — a complete guide for Kazakhstan</h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: 36 }}>Understanding Articles 113 and 149 of the Labor Code, penalty interest calculations, and your path to recovery through the Labor Inspectorate or court.</p>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: 18, background: 'rgba(201,168,76,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 14, color: '#C9A84C' }}>M</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Mira Seitkali</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>May 2, 2026 · 8 min read</div>
              </div>
            </div>
          </div>
          <div style={{ background: 'linear-gradient(135deg,#1C2333 0%,#0F1629 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 320, position: 'relative' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(201,168,76,0.12) 0%,transparent 70%)' }} />
            <LogoMark />
          </div>
        </Link>
      </section>

      {/* Post grid */}
      <section style={{ padding: '0 80px 80px', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          {POSTS.map(p => (
            <Link key={p.title} href="/blog/post" style={{ background: '#fff', border: '1px solid #E8E6E1', borderRadius: 14, overflow: 'hidden', textDecoration: 'none', display: 'block', transition: 'box-shadow 0.2s, transform 0.2s' }}>
              <div style={{ height: 160, background: 'linear-gradient(135deg,#1C2333 0%,#2A3450 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LogoMark />
              </div>
              <div style={{ padding: 24 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', marginBottom: 14, background: p.catBg, color: p.catText }}>{p.cat}</span>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, fontWeight: 600, color: '#0F1629', lineHeight: 1.4, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: '#4A4A6A', lineHeight: 1.6, marginBottom: 18 }}>{p.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: '#8A8AA0' }}>{p.author} · {p.date}</span>
                  <span style={{ fontSize: 12, background: '#F0EDE8', color: '#4A4A6A', padding: '3px 8px', borderRadius: 8 }}>{p.read}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button style={{ padding: '12px 32px', borderRadius: 8, border: '1.5px solid #D4D0C8', background: '#fff', color: '#4A4A6A', fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Load more articles</button>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: 80, background: '#0F1629', textAlign: 'center' }}>
        <div style={{ maxWidth: 520, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 38, fontWeight: 600, color: '#fff', marginBottom: 16, letterSpacing: '-0.3px' }}>Legal clarity, weekly.</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.45)', marginBottom: 32, lineHeight: 1.7 }}>New articles on Kazakhstani law, product updates, and legal guides — delivered every Tuesday.</p>
          <div style={{ display: 'flex', gap: 10, maxWidth: 400, margin: '0 auto' }}>
            <input type="email" placeholder="your@email.com" style={{ flex: 1, padding: '11px 16px', borderRadius: 8, border: '1.5px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)', color: '#fff', fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: 'none' }} />
            <button style={{ padding: '11px 22px', borderRadius: 8, background: '#C9A84C', color: '#0F1629', border: 'none', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap' }}>Subscribe</button>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)', marginTop: 12 }}>No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </>
  )
}
