# Haziq AI Chat

A modern AI chat application built with Next.js, featuring text conversations and file upload capabilities.

## Features

- 💬 **Text Chat**: Engage in conversations with AI
- 📎 **File Uploads**: Upload and share images, PDFs, documents, and more
- 🖼️ **Image Analysis**: AI can analyze and describe uploaded images
- 📄 **Document Processing**: Upload text files, PDFs, and other documents for AI analysis
- 💾 **Conversation History**: All chats and attachments are saved
- 🔐 **User Authentication**: Secure login and user management
- 📊 **Usage Tracking**: Monitor your message usage and limits

## Supported File Types

- **Images**: PNG, JPG, JPEG, GIF, WebP
- **Documents**: PDF, DOC, DOCX, TXT
- **Spreadsheets**: CSV, XLS, XLSX

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up your environment variables (see `.env.example`)
4. Run the development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## File Upload Usage

1. Click the paperclip icon (📎) in the chat input
2. Select one or more files to upload
3. Files will appear as previews above the text input
4. Type your message and send - the AI will analyze your files and respond
5. Remove files by clicking the X button on each file preview

## Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **AI**: OpenAI GPT-4o with Vercel AI SDK
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS, Radix UI
