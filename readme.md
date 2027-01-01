# Memora AI

A local AI chatbot that aims to remember relevant information across conversations, without relying on a paid AI API.

## Tech Stack
- Next.js + React — frontend and backend
- TypeScript — application logic
- Ollama — local AI model runner
- Qwen 2.5 (1.5B) — language model

## How to Run

1. Start Ollama on your computer.
2. Confirm the model is available:
   ```bash
   ollama list
   ```
   If missing, run `ollama pull qwen2.5:1.5b`.
3. Open the `web` project folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:3000.

## Important Files

- `web/app/page.tsx` — chat interface, user input and message history.
- `web/app/api/chat/route.ts` — receives messages, calls Ollama and returns the AI reply.

## How It Works

User message → React frontend → POST /api/chat → Ollama (localhost:11434) → Qwen model → response displayed in chat.

React state stores the conversation while the page is open. The application sends recent messages to the model so it can understand the current conversation.

## Current Progress

- [x] Local Qwen model installed and running
- [x] Chat interface built
- [x] Frontend connected to the backend API
- [x] Conversation context within the current session
- [ ] Persistent memory after refresh or restart
- [ ] User-specific memory and retrieval

## Next Milestone

Save chat history in a database and load it again when the application restarts. Verify that Memora remembers my name even after closing and reopening the app.

## Development Log

Whenever I finish a task, record what I changed, why I changed it and what to do next.