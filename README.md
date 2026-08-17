# Peers AI Assistant

An AI-powered executive assistant built with **Next.js, TypeScript, the Vercel AI SDK, OpenAI GPT-5.5, and Supabase**.

The project demonstrates how to build an AI application with a structured server-side API, authenticated users, persistent conversations, and a service layer that separates business logic from API routes.

## Overview

Peers AI Assistant is a full-stack AI application designed around conversational interaction and persistent user conversations.

The application provides a foundation for building AI-powered business assistants that can securely identify users, create and manage conversations, send messages to an LLM, persist conversation history, and return structured responses to the frontend.

## Key Capabilities

* AI-powered conversational interface
* OpenAI GPT-5.5 integration
* Server-side AI API route using Next.js
* Vercel AI SDK integration
* Supabase authentication
* Persistent conversation management
* Persistent user and assistant messages
* Automatic conversation title generation
* Conversation ID management
* Structured JSON API responses
* Server-side error handling
* Service-layer architecture for reusable business logic

## Architecture

```text
User
  │
  ▼
Next.js Application
  │
  ▼
POST /api/chat
  │
  ▼
ChatService
  │
  ├── Authenticate current user
  │
  ├── Create/retrieve conversation
  │
  ├── Save user message
  │
  ▼
Vercel AI SDK
  │
  ▼
OpenAI GPT-5.5
  │
  ▼
Generated assistant response
  │
  ├── Save assistant message
  │
  ▼
Structured JSON response
```

## AI Integration

The application uses the Vercel AI SDK to communicate with OpenAI.

The chat API processes incoming messages and sends them to GPT-5.5:

```typescript
const result = await generateText({
  model: openai("gpt-5.5"),
  messages,
});
```

The generated response is then persisted as an assistant message before being returned to the client.

## Backend API

The primary conversational endpoint is:

```text
POST /api/chat
```

The endpoint:

1. Authenticates the current user.
2. Receives the conversation messages.
3. Identifies the latest user message.
4. Creates or retrieves the conversation.
5. Saves the user's message.
6. Sends the conversation to GPT-5.5.
7. Saves the generated assistant response.
8. Returns the response and conversation ID.

Example response structure:

```json
{
  "id": "response-id",
  "role": "assistant",
  "content": "AI-generated response",
  "conversationId": "conversation-id"
}
```

## Authentication and Data Management

Supabase is used for authentication and application data management.

The `ChatService` verifies the authenticated user before allowing chat operations:

```typescript
const {
  data: { user },
} = await supabase.auth.getUser();
```

Unauthenticated requests are rejected rather than allowing anonymous access to conversation operations.

The application also separates conversation and message persistence into dedicated modules, keeping the API route focused on request handling and orchestration.

## Service-Layer Design

The application uses a dedicated `ChatService` rather than placing all business logic directly inside the API route.

The service is responsible for:

* Current-user authentication
* Conversation creation
* Conversation reuse
* Conversation title generation
* User-message persistence
* Assistant-message persistence

This separation makes the application easier to maintain and provides a cleaner foundation for extending the assistant with additional integrations and automated workflows.

## Technology Stack

| Technology     | Purpose                             |
| -------------- | ----------------------------------- |
| Next.js        | Full-stack application framework    |
| TypeScript     | Application development             |
| Vercel AI SDK  | LLM integration                     |
| OpenAI GPT-5.5 | AI model                            |
| Supabase       | Authentication and data persistence |
| Node.js        | Server-side runtime                 |
| React          | User interface                      |

## Project Structure

```text
peers-ai-assistant/
├── app/
│   ├── (auth)/
│   ├── (dashboard)/
│   ├── (marketing)/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts
│   │   └── conversations/
│   ├── layout.tsx
│   └── globals.css
│
├── components/
├── lib/
│   ├── chat/
│   ├── services/
│   │   └── chat-service.ts
│   └── supabase/
│
├── public/
├── CLAUDE.md
├── AGENTS.md
└── package.json
```

## Engineering Focus

This project demonstrates practical experience with:

* LLM API integration
* Server-side AI workflows
* REST-style API endpoints
* Authentication
* Database-backed conversations
* Structured data handling
* Backend service abstractions
* Error handling
* Full-stack Next.js development

The architecture is designed to provide a foundation that can be extended with additional business APIs, automation workflows, external services, and AI-powered capabilities.

## Getting Started

### Prerequisites

* Node.js
* npm, pnpm, yarn, or Bun
* Supabase project
* OpenAI API access

### Installation

Clone the repository:

```bash
git clone https://github.com/tundepeers-svg/peers-ai-assistant.git
cd peers-ai-assistant
```

Install dependencies:

```bash
npm install
```

Configure the required environment variables for the application's Supabase and OpenAI integrations.

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Portfolio Note

Peers AI Assistant is a practical demonstration of building an AI-enabled full-stack application rather than a simple frontend chatbot.

The project focuses on the complete application flow:

**Authentication → API → AI model → conversation persistence → structured response**

It demonstrates the engineering patterns used when integrating AI capabilities into real software systems and provides a foundation for extending the assistant into broader business automation and systems-integration workflows.

## Author

**Tundepeers SVG**

GitHub: https://github.com/tundepeers-svg
