import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/Providers'

export const metadata: Metadata = {
  title: 'Law.ai — AI Legal Counsel for Kazakhstan',
  description: 'Ask legal questions, analyze contracts, generate documents — all grounded in Kazakhstani law, with exact article citations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
