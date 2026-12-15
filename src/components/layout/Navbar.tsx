'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from '@/components/ui/Logo'

const NAV_LINKS = [
  { label: 'Features', href: '/features' },
  { label: 'For Business', href: '/for-business' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <>
      <style>{`
        .nav-link{font-size:14px;color:#4A4A6A;text-decoration:none;transition:color 0.15s}
        .nav-link:hover{color:#0F1629}
        .nav-link-active{font-size:14px;font-weight:600;color:#0F1629;text-decoration:none;border-bottom:2px solid #C9A84C;padding-bottom:2px}
        .nav-btn-outline{display:inline-flex;align-items:center;padding:7px 14px;border-radius:8px;background:transparent;color:#4A4A6A;border:1.5px solid #D4D0C8;font-size:13px;font-weight:500;text-decoration:none;transition:border-color 0.15s}
        .nav-btn-outline:hover{border-color:#C9A84C;color:#0F1629}
        .nav-btn-gold{display:inline-flex;align-items:center;padding:7px 14px;border-radius:8px;background:#C9A84C;color:#0F1629;font-size:13px;font-weight:600;text-decoration:none;transition:background 0.15s}
        .nav-btn-gold:hover{background:#A8893A}
      `}</style>
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(248,247,244,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E8E6E1', padding: '0 60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <Logo />
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href ? 'nav-link-active' : 'nav-link'}>
              {link.label}
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link href="/signin" className="nav-btn-outline">Sign in</Link>
          <Link href="/signup" className="nav-btn-gold">Start free →</Link>
        </div>
      </nav>
    </>
  )
}
