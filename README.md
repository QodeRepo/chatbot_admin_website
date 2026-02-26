# Chatbot Admin Website

A comprehensive chatbot administration platform with user management and admin handover support.

## Features

### User Portal
- ✅ User registration and authentication
- ✅ Company profile setup
- ✅ Multiple chatbot types (Support, Sales, Assistant, etc.)
- ✅ Knowledge base management (Web, PDF, Docs)
- ✅ Interactive chat demo interface

### Admin Portal
- ✅ Admin authentication and dashboard
- ✅ Handover management (Pending, Assigned, Resolved)
- ✅ Real-time chat with users
- ✅ Conversation history
- ✅ Handover assignment and resolution

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Access Points

- **User Portal:** http://localhost:5173/
- **Admin Panel:** http://localhost:5173/admin/login

## Documentation

- [Admin Panel Guide](./ADMIN_PANEL.md) - Complete admin features documentation
- Backend API: http://localhost:8000

## Tech Stack

- React 19.1.1 + TypeScript
- Vite 7.x
- Tailwind CSS 4.1.12
- React Router DOM 7.8.2

## Routes

### User Routes
- `/` - Sign Up
- `/workspace/:workspaceId/company-setup` - Company Setup
- `/workspace/:workspaceId/select-bot-type` - Bot Type Selection
- `/workspace/:workspaceId/knowledge-base/:botId` - Knowledge Source
- `/workspace/:workspaceId/chat/:botId` - Chat Demo

### Admin Routes
- `/admin/login` - Admin Login
- `/admin/dashboard` - Handover Dashboard
- `/admin/chat/:handoverId` - Chat with User