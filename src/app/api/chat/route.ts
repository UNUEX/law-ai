import { NextRequest, NextResponse } from 'next/server'
import { chat } from '@/lib/openrouter'

export async function POST(req: NextRequest) {
  const { messages, stream = false } = await req.json()

  if (!messages || !Array.isArray(messages)) {
    return NextResponse.json({ error: 'messages array required' }, { status: 400 })
  }

  const system = `You are Law.ai, an AI legal assistant specializing in Kazakhstani law.
You provide accurate, helpful legal information grounded in Kazakhstani legislation.
When answering:
- Always cite specific articles (e.g., "Article 113 of the Labor Code RK")
- Distinguish between definitive legal rules and areas requiring professional advice
- Be clear and use plain language, avoiding unnecessary jargon
- Note when issues require consultation with a qualified attorney
- Focus primarily on Kazakhstan jurisdiction unless asked otherwise

You are NOT a replacement for a licensed attorney. Always remind users of this for complex matters.`

  try {
    const res = await chat({ messages, stream, system })

    if (stream) {
      // Pass the stream directly through
      return new Response(res.body, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        },
      })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    console.error('OpenRouter error:', err)
    return NextResponse.json({ error: 'AI service error' }, { status: 502 })
  }
}
