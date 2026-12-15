# Law AI

Prototype of an AI legal assistant for the law of Kazakhstan.

![Assistant workspace](docs/screenshot.png)

## What is inside

- AI chat that is instructed to name specific articles of law
- Workspace, documents, team and settings pages
- Landing, pricing, business and blog pages
- Google sign-in

**Status:** prototype. The chat is connected to a language model. Cases, documents and team members are sample data, and the figures on the landing page are placeholders. Answers are not checked against a legal database and do not replace a lawyer.

## Stack

Next.js, React, TypeScript, Tailwind CSS, NextAuth, OpenRouter

## Run

```bash
npm install
cp .env.example .env.local   # add your keys
npm run dev
```

Open http://localhost:3000.

The model is set in `src/lib/openrouter.ts`.
