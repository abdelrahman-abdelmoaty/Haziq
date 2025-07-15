# 🤖 Haziq - AI Chat Assistant

![Haziq Banner]([https://github.com/user-attachments/assets/25ecf646-7854-44e5-ab41-9184572fdb4f](https://github.com/user-attachments/assets/51eca41d-e0e5-4402-a535-0a4a965b4958))

> Modern AI-powered chat application built with Next.js 15, featuring intelligent conversations, document analysis, and file upload capabilities with secure authentication.

**🚀 Live Demo**: [https://haziq.app](https://haziq.app)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Authentication](#authentication)
- [File Upload System](#file-upload-system)
- [Development](#development)

## Overview

Haziq is a comprehensive AI chat application that provides intelligent conversations, document analysis, and file processing capabilities. Built with modern web technologies, it offers a seamless user experience with secure authentication, subscription management, and advanced AI integration using OpenAI's GPT models.

## Features

### Core Functionality
- 💬 **Intelligent Conversations** - Advanced AI chat with context awareness
- 📎 **File Upload & Analysis** - Support for images, PDFs, documents, and spreadsheets
- 🖼️ **Image Processing** - AI-powered image analysis and description
- 📄 **Document Processing** - Extract and analyze content from various document formats
- 💾 **Conversation History** - Persistent chat storage with full conversation management
- 🔐 **Secure Authentication** - Email/password and OAuth authentication (Google, GitHub)
- 📊 **Usage Tracking** - Monitor message usage and subscription limits
- 💳 **Subscription Management** - Stripe integration for premium features

### Technical Features
- ⚡ **Real-time Chat** - Streaming AI responses with typing indicators
- 🎨 **Modern UI/UX** - Clean, responsive design with dark/light theme support
- 📱 **Mobile-First** - Optimized for all devices and screen sizes
- 🔍 **SEO Optimized** - Comprehensive meta tags and structured data
- 🚀 **Performance** - Optimized loading and caching strategies
- 🛡️ **Security** - Input validation, rate limiting, and secure data handling

## Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Animations**: Tailwind CSS animations

### Backend
- **API**: Next.js API Routes
- **Server Actions**: Next.js Server Actions for data mutations
- **Database**: PostgreSQL with Prisma ORM (hosted on Neon)
- **Authentication**: Auth.js (formally NextAuth.js)
- **Payments**: Stripe integration

### AI & ML
- **AI SDK**: Vercel AI SDK
- **Models**: OpenAI GPT-4o
- **Document Processing**: Built-in text extraction
- **Image Analysis**: Vision model integration

### Development
- **Package Manager**: pnpm
- **Type Checking**: TypeScript 5.8
- **Linting**: ESLint 9
- **Database**: Prisma migrations
- **Analytics**: Vercel Analytics

## Getting Started

### Prerequisites

- Node.js 18 or higher
- PostgreSQL database
- OpenAI API key
- Stripe keys (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/haziq/ai-chat-bot.git
   cd ai-chat-bot
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/haziq_db"
   NEXTAUTH_SECRET="your-nextauth-secret"
   OPENAI_API_KEY="your-openai-api-key"
   STRIPE_SECRET_KEY="your-stripe-secret-key"
   STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret"
   ```

4. **Set up the database**
   ```bash
   pnpm dlx prisma migrate dev
   pnpm dlx prisma generate
   ```

5. **Start development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm typecheck    # Run TypeScript check
pnpm studio       # Open Prisma Studio
```

## Project Structure

```
src/
├── app/                      # Next.js 15 App Router
│   ├── (app)/               # Main application routes
│   │   ├── (auth)/          # Authentication pages
│   │   │   ├── sign-in/     # Sign-in page and form
│   │   │   ├── sign-up/     # Sign-up page and form
│   │   │   └── auth.ts      # NextAuth configuration
│   │   ├── (user)/          # User dashboard routes
│   │   │   ├── settings/    # User settings
│   │   │   └── usage/       # Usage tracking
│   │   ├── pricing/         # Subscription plans
│   │   ├── support/         # Support page
│   │   └── page.tsx         # Homepage
│   ├── (chat)/              # Chat application
│   │   ├── chat/            # Chat interface
│   │   │   ├── [slug]/      # Dynamic chat rooms
│   │   │   └── page.tsx     # New chat page
│   │   └── actions.ts       # Chat server actions
│   ├── api/                 # API routes
│   │   ├── auth/            # Authentication endpoints
│   │   ├── chat/            # Chat API with server actions
│   │   └── stripe-webhooks/ # Stripe webhook handlers
│   ├── globals.css          # Global styles
│   └── layout.tsx           # Root layout
│
├── components/              # Reusable UI components
│   ├── auth/               # Authentication components
│   ├── chat/               # Chat-specific components
│   │   ├── chat-input-form.tsx    # Message input
│   │   ├── chat-message.tsx       # Message display
│   │   ├── chat-sidebar.tsx       # Chat navigation
│   │   ├── main-chat-area.tsx     # Main chat interface
│   │   └── markdown.tsx           # Markdown rendering
│   ├── layout/             # Layout components
│   │   ├── header/         # Header with navigation
│   │   └── footer.tsx      # Footer
│   ├── ui/                 # Base UI components
│   │   ├── button.tsx      # Button variants
│   │   ├── form.tsx        # Form components
│   │   ├── input.tsx       # Input fields
│   │   └── ...             # Other UI primitives
│   └── theme-toggle.tsx    # Dark/light theme toggle
│
├── lib/                    # Utility libraries
│   ├── auth.ts            # Authentication utilities
│   ├── db.ts              # Database connection
│   ├── stripe.ts          # Stripe configuration
│   ├── types.ts           # TypeScript types
│   └── utils.ts           # General utilities
│
├── prisma/                # Database schema and migrations
│   ├── migrations/        # Database migrations
│   └── schema.prisma      # Prisma schema
│
└── server/                # Server-side logic
    ├── account.ts         # Account management
    ├── chat.ts            # Chat operations
    ├── conversation.ts    # Conversation management
    ├── stripe.ts          # Stripe operations
    ├── usage.ts           # Usage tracking
    └── user.ts            # User operations
```

## Authentication

Haziq supports secure authentication:

### Supported Providers
- **Email/Password** - Traditional credential-based authentication
- **Google OAuth** - Sign in with Google account
- **GitHub OAuth** - Sign in with GitHub account

### Authentication Flow
1. User signs up or signs in through the auth pages
2. Auth.js handles the authentication process
3. User sessions are managed with secure cookies
4. Protected routes check authentication status
5. User data is stored in PostgreSQL via Prisma

## File Upload System

### Supported File Types
- **Images**: PNG, JPG, JPEG, GIF, WebP
- **Documents**: PDF, DOC, DOCX, TXT
- **Spreadsheets**: CSV, XLS, XLSX

### Upload Process
1. Click the paperclip icon (📎) in the chat input
2. Select one or more files (multiple selection supported)
3. Files appear as previews above the text input
4. AI analyzes files and provides intelligent responses
5. Remove files using the X button on each preview

### File Processing
- **Images**: Vision model analysis and description
- **Documents**: Text extraction and content analysis
- **Spreadsheets**: Data parsing and insights
- **Security**: File type validation and size limits

## Development

### Key Development Patterns

- **Component Architecture**: Modular design with reusable components
- **Server Actions**: Next.js server actions for data mutations
- **Type Safety**: Comprehensive TypeScript coverage
- **Database**: Prisma for type-safe database operations
- **State Management**: Zustand for client-side state
- **Error Handling**: Comprehensive error boundaries and validation

### Code Quality

- **ESLint**: Strict linting with Next.js configuration
- **TypeScript**: Strict type checking enabled
- **Prisma**: Type-safe database operations
- **Zod**: Runtime type validation
- **Security**: Input sanitization and validation

### Database Schema

The application uses a comprehensive database schema with:
- **Users**: User profiles and authentication
- **Conversations**: Chat session management
- **Messages**: Chat messages with attachments
- **Subscriptions**: Stripe subscription management
- **Accounts**: Authentication account management


## License

This project is open source and available for learning purposes. You are free to study, learn from, and understand the code structure and implementation patterns. However, direct commercial use or redistribution is not permitted without explicit permission. All code implemented by Abdelrahman Abdelmoaty.

---

*Built with passion by **Abdelrahman Abdelmoaty***
