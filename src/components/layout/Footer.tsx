import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'

const PRODUCT_LINKS = [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'For Business', href: '/for-business' },
  { label: 'Blog', href: '/blog' },
]

const ACCOUNT_LINKS = [
  { label: 'Sign in', href: '/signin' },
  { label: 'Sign up', href: '/signup' },
  { label: 'Dashboard', href: '/app/dashboard' },
  { label: 'Settings', href: '/app/settings' },
]

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
]

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="footer-col-title">{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {links.map((l) => (
          <Link key={l.label} href={l.href} className="footer-link">{l.label}</Link>
        ))}
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <>
      <style>{`
        .footer-col-title{font-size:11px;font-weight:700;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:14px}
        .footer-link{font-size:13px;color:rgba(255,255,255,0.5);text-decoration:none;transition:color 0.15s}
        .footer-link:hover{color:rgba(255,255,255,0.85)}
      `}</style>
      <footer style={{ paddingTop: 52, paddingBottom: 36, paddingLeft: 60, paddingRight: 60, background: '#080B17', color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
            <div>
              <Logo dark size="md" className="mb-4" />
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', lineHeight: 1.7, maxWidth: 260 }}>
                AI-powered legal assistant grounded in Kazakhstani law. Answers in seconds, not days.
              </p>
            </div>
            <FooterColumn title="Product" links={PRODUCT_LINKS} />
            <FooterColumn title="Account" links={ACCOUNT_LINKS} />
            <FooterColumn title="Legal" links={LEGAL_LINKS} />
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ fontSize: 13 }}>© 2026 Law.ai · Republic of Kazakhstan · All rights reserved</div>
            <div style={{ fontSize: 13 }}>Made for the Kazakhstani legal ecosystem</div>
          </div>
        </div>
      </footer>
    </>
  )
}
