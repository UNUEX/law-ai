'use client'

import { useState } from 'react'
import Link from 'next/link'

const B2C_FEATURES = [
  {
    icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    title: 'Legal Q&A in plain language',
    desc: 'Ask any question and get clear answers citing exact articles of Kazakhstani law.',
    href: '/features',
  },
  {
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>',
    title: 'Contract analysis',
    desc: 'Upload contracts, leases, or notices. AI highlights risks and explains obligations.',
    href: '/app/documents',
  },
  {
    icon: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    title: 'Document generation',
    desc: 'Generate legally sound agreements, claims, and statements in minutes.',
    href: '/app/workspace',
  },
]

const B2B_FEATURES = [
  {
    icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    title: 'Team workspace',
    desc: 'Centralize all cases, documents and legal research in one organized workspace.',
    href: '/for-business',
  },
  {
    icon: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    title: 'Analytics & reporting',
    desc: 'Track case activity, team efficiency, and legal risk exposure across projects.',
    href: '/app/dashboard',
  },
  {
    icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    title: 'Compliance monitoring',
    desc: 'Continuous monitoring of regulatory changes affecting your business.',
    href: '/for-business',
  },
]

export function FeatureTabs() {
  const [tab, setTab] = useState<'b2c' | 'b2b'>('b2c')
  const features = tab === 'b2c' ? B2C_FEATURES : B2B_FEATURES

  return (
    <section className="px-15 pt-15 pb-24 bg-navy">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-13 flex-wrap gap-5">
          <h2 className="font-serif text-6xl font-semibold text-white tracking-tight leading-[1.15]">
            Built for <span className="text-gold">everyone</span>
            <br />who needs legal clarity.
          </h2>
          <div className="flex gap-1 bg-white/[0.08] rounded p-0.5">
            <button
              onClick={() => setTab('b2c')}
              className={`px-4 py-2 rounded text-md font-medium transition-all duration-150 ${
                tab === 'b2c' ? 'bg-white text-navy' : 'bg-transparent text-white/50'
              }`}
            >
              👤 Individuals
            </button>
            <button
              onClick={() => setTab('b2b')}
              className={`px-4 py-2 rounded text-md font-medium transition-all duration-150 ${
                tab === 'b2b' ? 'bg-white text-navy' : 'bg-transparent text-white/50'
              }`}
            >
              🏢 Businesses
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-5">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="bg-white/[0.05] border border-white/[0.08] rounded-xl p-7.5 block hover:border-gold/40 transition-colors"
            >
              <div className="w-11 h-11 bg-gold/[0.12] rounded-md flex items-center justify-center mb-5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  dangerouslySetInnerHTML={{ __html: f.icon }}
                />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-md text-white/50 leading-7">{f.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
