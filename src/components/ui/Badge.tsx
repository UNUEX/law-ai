import { cn } from '@/lib/utils'
import { CSSProperties } from 'react'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  style?: CSSProperties
}

export function Badge({ children, className, style }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-0.5 rounded-full bg-gold-bg text-gold-muted text-xs font-bold tracking-wide uppercase',
        className
      )}
      style={style}
    >
      {children}
    </span>
  )
}
