'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { Logo } from '@/components/ui/Logo'
import { LayoutDashboard, MessageSquare, FileText, Users, Settings, Plus, LogOut } from 'lucide-react'

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Overview', href: '/app/dashboard' },
  { icon: MessageSquare, label: 'Workspace', href: '/app/workspace' },
  { icon: FileText, label: 'Documents', href: '/app/documents' },
  { icon: Users, label: 'Team', href: '/app/team' },
  { icon: Settings, label: 'Settings', href: '/app/settings' },
]

const RECENT_CHATS = [
  { id: '1', title: 'Labor dispute — wage arrears' },
  { id: '2', title: 'Lease agreement review' },
  { id: '3', title: 'LLC formation requirements' },
  { id: '4', title: 'Employment contract terms' },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()

  const userName = session?.user?.name ?? 'Aliya Bekova'
  const userInitial = userName.charAt(0).toUpperCase()
  const userPlan = 'Professional plan'

  return (
    <>
      <style>{`
        .sb-item{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:8px;font-size:13px;transition:all 0.15s;text-decoration:none;border:1px solid transparent;color:#4A4A6A;font-weight:400}
        .sb-item:hover{background:#F4F3F0;color:#0F1629}
        .sb-item.active{background:#FAF5E8;border-color:#E8C97A;font-weight:500;color:#0F1629}
        .sb-recent{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;font-size:12px;color:#4A4A6A;text-decoration:none;transition:background 0.12s;overflow:hidden}
        .sb-recent:hover{background:#F4F3F0}
        .sb-mode{flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:6px 4px;border-radius:6px;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:500;transition:all 0.15s}
      `}</style>
      <aside style={{ width: 252, background: '#fff', borderRight: '1px solid #E8E6E1', display: 'flex', flexDirection: 'column', flexShrink: 0, height: '100vh' }}>

        {/* Header */}
        <div style={{ padding: '14px 14px 10px', borderBottom: '1px solid #E8E6E1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Logo size="sm" href="/" />
            <button style={{ width: 28, height: 28, borderRadius: 7, background: '#FAF5E8', border: '1px solid #E8C97A', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={13} color="#C9A84C" />
            </button>
          </div>
          {/* Mode toggle */}
          <div style={{ display: 'flex', gap: 2, background: '#F4F3F0', borderRadius: 8, padding: 3, border: '1px solid #E8E6E1' }}>
            <button className="sb-mode" style={{ background: '#fff', color: '#0F1629', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/></svg>
              Personal
            </button>
            <button className="sb-mode" style={{ background: 'transparent', color: '#8A8AA0' }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              Business
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {NAV_ITEMS.map(({ icon: Icon, label, href }) => {
            const active = pathname === href
            return (
              <Link key={href} href={href} className={`sb-item${active ? ' active' : ''}`}>
                <Icon size={14} color={active ? '#C9A84C' : '#4A4A6A'} />
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Recent */}
        <div style={{ padding: '4px 10px 8px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#8A8AA0', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, padding: '0 2px' }}>Recent</div>
          {RECENT_CHATS.map(chat => (
            <Link key={chat.id} href={`/app/workspace?chat=${chat.id}`} className="sb-recent">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#8A8AA0" strokeWidth="1.5" strokeLinecap="round" style={{ flexShrink: 0 }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{chat.title}</span>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div style={{ marginTop: 'auto', borderTop: '1px solid #E8E6E1' }}>
          <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            {session?.user?.image ? (
              <img src={session.user.image} alt={userName} style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0 }} />
            ) : (
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#0F1629', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{userInitial}</div>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: '#0F1629', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{userName}</div>
              <div style={{ fontSize: 11, color: '#8A8AA0' }}>{userPlan}</div>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              title="Sign out"
              style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #E8E6E1', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
            >
              <LogOut size={13} color="#8A8AA0" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
