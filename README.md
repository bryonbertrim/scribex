# ScribeX - AI-Powered Document Editor

A clean, minimal document editor that lets you reference knowledge as you write, with an AI assistant that understands your context.

## Tech Stack

- **Next.js** (App Router) - React framework
- **Convex** - Backend, real-time database, and authentication
- **TipTap** - Rich text editor (based on ProseMirror)
- **OpenAI** - AI writing assistant (GPT-4o)
- **Tailwind CSS** - Styling with serif typography

## Getting Started

### Prerequisites

- Node.js 18+
- A [Convex](https://convex.dev) account
- An [OpenAI](https://platform.openai.com) API key

### 1. Install Dependencies

```bash
cd scribex
npm install
```

### 2. Set Up Convex

Run the Convex development server. This will prompt you to log in and create a project:

```bash
npx convex dev
```

This will:
- Create your Convex project
- Generate the `convex/_generated/` files
- Populate `.env.local` with `NEXT_PUBLIC_CONVEX_URL`
- Start syncing your backend functions

### 3. Generate Auth Keys

Create and run the key generation script:

```bash
node -e "
const { exportJWK, exportPKCS8, generateKeyPair } = require('jose');
(async () => {
  const keys = await generateKeyPair('RS256', { extractable: true });
  const privateKey = await exportPKCS8(keys.privateKey);
  const publicKey = await exportJWK(keys.publicKey);
  const jwks = JSON.stringify({ keys: [{ use: 'sig', ...publicKey }] });
  console.log('JWT_PRIVATE_KEY=' + JSON.stringify(privateKey.trimEnd().replace(/\\n/g, ' ')));
  console.log('JWKS=' + jwks);
})();
"
```

Or generate keys using the ESM version:

```bash
npx @convex-dev/auth
```

Then set these environment variables in the Convex dashboard:
- `JWT_PRIVATE_KEY`
- `JWKS`
- `SITE_URL` = `http://localhost:3000` (for local development)

### 4. Set OpenAI API Key

In the Convex dashboard, add:
- `OPENAI_API_KEY` = your OpenAI API key

### 5. Start the Development Server

In one terminal, run the Convex dev server:

```bash
npx convex dev
```

In another terminal, start Next.js:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
scribex/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Landing page
│   ├── auth/page.tsx             # Login/Signup
│   ├── dashboard/page.tsx        # Document dashboard
│   ├── document/[id]/page.tsx    # Document editor
│   ├── layout.tsx                # Root layout
│   └── ConvexClientProvider.tsx  # Convex auth provider
├── components/
│   ├── auth/AuthForm.tsx         # Auth form component
│   ├── landing/                  # Landing page components
│   ├── dashboard/                # Dashboard components
│   └── editor/                   # Editor components
│       ├── DocumentEditor.tsx    # TipTap editor
│       ├── EditorToolbar.tsx     # Formatting toolbar
│       ├── KnowledgeSidebar.tsx  # Knowledge panel (left)
│       ├── AIChatSidebar.tsx     # AI chat (right)
│       └── DocumentHeader.tsx    # Title + navigation
├── convex/
│   ├── schema.ts                 # Database schema
│   ├── documents.ts              # Document CRUD
│   ├── knowledge.ts              # Knowledge entries
│   ├── ai.ts                     # OpenAI integration
│   ├── aiMessages.ts             # Chat message storage
│   ├── users.ts                  # User queries
│   ├── auth.ts                   # Auth configuration
│   ├── auth.config.ts            # Auth providers
│   └── http.ts                   # HTTP routes
└── middleware.ts                 # Route protection
```

## Features

- **Rich Text Editor** - Full formatting with headings, lists, blockquotes, code
- **Knowledge Context** - Add reference materials for AI context
- **AI Writing Assistant** - Chat with AI that uses your knowledge and document
- **Auto-Save** - Documents save automatically as you type
- **Real-Time** - Powered by Convex's reactive database
