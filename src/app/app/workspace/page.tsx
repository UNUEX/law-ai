'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Paperclip } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  citation?: { code: string; text: string }
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'user',
    content: "My employer hasn't paid my salary for 2 months. What are my rights?",
  },
  {
    id: '2',
    role: 'assistant',
    content:
      'Under Kazakhstani labor law, you have clear remedies. Your employer is in breach of Article 113 of the Labor Code.',
    citation: {
      code: 'Labor Code RK · Art. 113',
      text: 'Wages must be paid at least once per month. Delay of 15+ days: employee entitled to 0.5% daily compensation on arrears.',
    },
  },
]

const SUGGESTIONS = [
  'What are my rights as a tenant in Kazakhstan?',
  'How do I register an LLC (ТОО) in Kazakhstan?',
  'Can my employer terminate me without cause?',
  'What does Article 319 of the Civil Code say?',
]

function UserMessage({ content }: { content: string }) {
  return (
    <div className="flex justify-end">
      <div className="bg-navy text-white px-4 py-2.5 rounded-[12px_12px_4px_12px] text-sm max-w-[480px] leading-7">
        {content}
      </div>
    </div>
  )
}

function AssistantMessage({ content, citation }: { content: string; citation?: Message['citation'] }) {
  return (
    <div className="flex flex-col gap-2.5 max-w-[560px]">
      <div className="bg-white border border-border px-4 py-3 rounded-[4px_12px_12px_12px] text-sm leading-7 text-text">
        {content}
      </div>
      {citation && (
        <div className="bg-gold-bg border-l-[3px] border-gold px-4 py-3 rounded-r-lg">
          <div className="text-2xs font-bold text-gold-muted uppercase tracking-widest mb-1.5">{citation.code}</div>
          <div className="text-xs text-text leading-6">{citation.text}</div>
        </div>
      )}
      <div className="flex gap-1.5 flex-wrap">
        <button className="flex items-center gap-1 px-3 py-1.5 rounded bg-navy text-white text-xs font-semibold hover:bg-navy-mid transition-colors">
          Draft a claim
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 rounded bg-white text-text-mid border border-border text-xs hover:border-gold transition-colors">
          Find precedents
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 rounded bg-white text-text-mid border border-border text-xs hover:border-gold transition-colors">
          Explain more
        </button>
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex gap-1.5 items-center px-4 py-3 bg-white border border-border rounded-[4px_12px_12px_12px] w-fit">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-text-light animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  )
}

export default function WorkspacePage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      const data = await res.json()
      const content = data.choices?.[0]?.message?.content ?? 'Sorry, I could not process that request.'

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content,
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Connection error. Please check your internet connection and try again.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const isEmpty = messages.length === 0

  return (
    <div className="h-full flex flex-col bg-[#FAFAF8]">
      {/* Top bar */}
      <div className="h-14 px-5 border-b border-border bg-white flex items-center gap-2 flex-shrink-0">
        <div className="w-2 h-2 rounded-sm bg-success" />
        <span className="text-sm font-medium text-navy">Kazakhstan Civil Code</span>
        <span className="text-xs text-text-light ml-1">· Active context</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-5">
        {isEmpty ? (
          <div className="h-full flex flex-col items-center justify-center gap-6 max-w-[520px] mx-auto">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-navy mb-2 text-center">
                How can I help you today?
              </h2>
              <p className="text-md text-text-mid text-center leading-7">
                Ask any legal question grounded in Kazakhstani law.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 w-full">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="px-3.5 py-2.5 bg-white border border-border rounded text-sm text-text-mid text-left hover:border-gold hover:text-navy transition-colors leading-snug"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 max-w-[680px] mx-auto">
            {messages.map((msg) =>
              msg.role === 'user' ? (
                <UserMessage key={msg.id} content={msg.content} />
              ) : (
                <AssistantMessage key={msg.id} content={msg.content} citation={msg.citation} />
              )
            )}
            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="px-5 py-4 border-t border-border bg-white flex-shrink-0">
        <div className="max-w-[680px] mx-auto flex items-end gap-2.5 bg-cream border border-border rounded-lg px-3.5 py-2.5">
          <button className="text-text-light hover:text-text-mid transition-colors mb-0.5 flex-shrink-0">
            <Paperclip size={16} />
          </button>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your legal situation..."
            rows={1}
            className={cn(
              'flex-1 bg-transparent text-sm text-text placeholder:text-text-light outline-none resize-none font-sans leading-6',
              'max-h-[120px] overflow-y-auto'
            )}
            style={{ height: 'auto' }}
            onInput={(e) => {
              const el = e.currentTarget
              el.style.height = 'auto'
              el.style.height = Math.min(el.scrollHeight, 120) + 'px'
            }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="w-8 h-8 rounded flex items-center justify-center bg-gold disabled:opacity-40 hover:bg-gold-muted transition-colors flex-shrink-0"
          >
            <Send size={14} className="text-navy" />
          </button>
        </div>
        <p className="text-center text-xs text-text-light mt-2">
          Law.ai can make mistakes. For important matters, consult a qualified attorney.
        </p>
      </div>
    </div>
  )
}
