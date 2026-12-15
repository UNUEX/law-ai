import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  dark?: boolean
  size?: 'sm' | 'md' | 'lg'
  href?: string
  className?: string
}

const sizes = {
  sm: { icon: 20, text: 'text-base' },
  md: { icon: 26, text: 'text-2xl' },
  lg: { icon: 32, text: 'text-3xl' },
}

export function Logo({ dark = false, size = 'md', href = '/', className }: LogoProps) {
  const { icon, text } = sizes[size]

  return (
    <Link href={href} className={cn('flex items-center gap-2', className)}>
      <svg width={icon} height={icon} viewBox="0 0 28 28" fill="none">
        <rect x="13" y="4" width="2" height="18" rx="1" fill="#C9A84C" />
        <rect x="7" y="10" width="14" height="1.5" rx="0.75" fill="#C9A84C" />
        <circle cx="14" cy="4" r="2.5" fill="#C9A84C" />
        <path d="M4 14 Q7 18 10 14" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M18 14 Q21 18 24 14" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <rect x="12.5" y="21" width="3" height="2" rx="0.5" fill="#C9A84C" />
        <rect x="9" y="22.5" width="10" height="1.5" rx="0.75" fill="#C9A84C" />
      </svg>
      <span
        className={cn('font-serif font-semibold tracking-tight', text, dark ? 'text-white' : 'text-navy')}
      >
        Han&<span className="text-gold">Sagit</span>
      </span>
    </Link>
  )
}
