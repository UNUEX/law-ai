'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FaqItemProps {
  question: string
  answer: string
  isLast?: boolean
}

export function FaqItem({ question, answer, isLast }: FaqItemProps) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={cn('px-7 py-5 cursor-pointer', !isLast && 'border-b border-border')}
      onClick={() => setOpen(!open)}
    >
      <div className="flex justify-between items-center gap-4">
        <span className="text-lg font-semibold text-navy">{question}</span>
        <ChevronDown
          size={18}
          className={cn('flex-shrink-0 text-text-light transition-transform duration-200', open && 'rotate-180')}
        />
      </div>
      {open && (
        <div className="pt-2.5 text-md text-text-mid leading-7">{answer}</div>
      )}
    </div>
  )
}
