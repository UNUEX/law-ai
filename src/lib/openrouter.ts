// OpenRouter API client
// Docs: https://openrouter.ai/docs

export const OPENROUTER_BASE = 'https://openrouter.ai/api/v1'

// Model to use — change here to swap models across the whole app
export const DEFAULT_MODEL = 'anthropic/claude-3.5-sonnet'

export interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface ChatOptions {
  model?: string
  messages: Message[]
  stream?: boolean
  temperature?: number
  max_tokens?: number
  system?: string
}

/**
 * Call OpenRouter chat completions.
 * Must be called from a Next.js API Route (server-side) so the key stays secret.
 */
export async function chat(options: ChatOptions): Promise<Response> {
  const { model = DEFAULT_MODEL, messages, stream = false, temperature = 0.3, max_tokens = 2000, system } = options

  const body: Record<string, unknown> = {
    model,
    messages: system
      ? [{ role: 'system', content: system }, ...messages]
      : messages,
    stream,
    temperature,
    max_tokens,
  }

  return fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'HTTP-Referer': process.env.NEXTAUTH_URL ?? 'http://localhost:3000',
      'X-Title': 'Law.ai',
    },
    body: JSON.stringify(body),
  })
}

/**
 * Parse a non-streaming response and return the assistant message text.
 */
export async function chatText(options: Omit<ChatOptions, 'stream'>): Promise<string> {
  const res = await chat({ ...options, stream: false })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`OpenRouter error ${res.status}: ${err}`)
  }
  const data = await res.json()
  return data.choices?.[0]?.message?.content ?? ''
}
