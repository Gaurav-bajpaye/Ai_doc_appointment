# 🏥 AI Doctor Appointment System

An AI-powered doctor appointment booking system with WhatsApp integration using LangChain and React.

## 🌟 Features

- **AI-Powered Booking**: Natural language understanding for appointment management
- **WhatsApp Integration**: Book, cancel, and reschedule via WhatsApp messages
- **Admin Dashboard**: Beautiful React dashboard for managing doctors and appointments
- **Smart Availability**: Real-time doctor availability checking
- **Conversation Memory**: AI remembers context within conversations

## 🏗️ Architecture

```
WhatsApp → Node.js Webhook → LangChain Agent → Database → WhatsApp Response
                                    ↓
                              Tools (6 total):
                              ├── Check Availability
                              ├── Book Appointment
                              ├── Cancel Appointment
                              ├── Reschedule Appointment
                              ├── List Doctors
                              └── Get Appointments
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key (for LangChain)
- WhatsApp Business API credentials (optional for testing)

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your API keys

# Generate Prisma client and create database
npm run db:generate
npm run db:push

# Seed sample data
npm run db:seed

# Start development server
npm run dev
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Access the Application

- **Frontend Dashboard**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 📱 Testing Without WhatsApp

Use the **AI Chat Test** page in the dashboard to test the AI agent without WhatsApp integration.

## 🔧 Configuration

### Environment Variables (backend/.env)

```env
# WhatsApp Cloud API
WHATSAPP_TOKEN=your_access_token
WHATSAPP_PHONE_ID=your_phone_number_id
WEBHOOK_VERIFY_TOKEN=your_verify_token

# OpenAI (required)
OPENAI_API_KEY=your_openai_key

# Database (SQLite by default)
DATABASE_URL="file:./dev.db"

# Server
PORT=3001
```

## 📁 Project Structure

```
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.ts          # Sample data
│   ├── src/
│   │   ├── agent/
│   │   │   ├── agent.ts     # LangChain AI agent
│   │   │   └── tools/       # Agent tools
│   │   ├── routes/
│   │   │   ├── api.ts       # REST API endpoints
│   │   │   └── webhook.ts   # WhatsApp webhook
│   │   ├── services/
│   │   │   ├── database.ts  # Prisma client
│   │   │   └── whatsapp.ts  # WhatsApp API
│   │   └── index.ts         # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API client
│   │   └── App.tsx          # Main app
│   └── package.json
└── README.md
```

## 🤖 AI Agent Capabilities

The AI agent can:
- ✅ Book appointments with specific doctors
- ✅ Check doctor availability
- ✅ Cancel existing appointments
- ✅ Reschedule appointments
- ✅ List available doctors by specialty
- ✅ Show patient's upcoming appointments
- ✅ Ask follow-up questions for missing info
- ✅ Never hallucinate availability (always checks DB)

## 📝 Sample Conversations

```
User: I want to see a cardiologist
Bot: Found 1 available doctor(s): Dr. Michael Chen (Cardiologist)
     Available: Monday, Wednesday, Friday from 10:00-18:00

User: Book with him tomorrow at 2pm
Bot: ✅ Appointment confirmed! You have an appointment with 
     Dr. Michael Chen on [date] at 14:00.

User: Cancel my appointment
Bot: Your appointment with Dr. Michael Chen on [date] at 14:00 
     has been cancelled.
```

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, TailwindCSS, Vite
- **Backend**: Node.js, Express, TypeScript
- **AI**: LangChain, OpenAI GPT-4
- **Database**: SQLite (Prisma ORM)
- **Messaging**: WhatsApp Cloud API

## 📄 License

MIT
