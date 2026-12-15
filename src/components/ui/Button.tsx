import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'outline' | 'ghost' | 'dark'
  size?: 'sm' | 'md' | 'lg'
}

const variants = {
  gold: 'bg-gold text-navy hover:bg-gold-muted border-transparent',
  outline: 'bg-transparent text-text-mid border-border-mid hover:border-gold hover:text-navy',
  ghost: 'bg-transparent text-text-mid border-transparent hover:bg-black/5',
  dark: 'bg-navy text-white border-transparent hover:bg-navy-mid',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded gap-1.5',
  md: 'px-4 py-2 text-md rounded gap-2',
  lg: 'px-7 py-3 text-lg rounded gap-2',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'gold', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-sans font-semibold border cursor-pointer transition-colors duration-150',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
