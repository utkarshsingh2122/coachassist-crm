# CoachAssist CRM

A mini _CRM application for wellness coaches_ to manage leads, track activities, generate AI follow-ups, and view analytics.

## Tech Stack

**Frontend**

- Next.js
- Tailwind CSS

**Backend**

- Node.js
- Express.js

**Database**

- MongoDB (Mongoose)

**Caching & Rate Limiting**

- Redis

**AI Integration**

- Google Gemini API

---

# Project Structure

```
coachassist-crm
│
├── backend
│   ├── models
│   ├── routes
│   ├── config
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend
│   ├── app
│   ├── components
│   └── package.json
│
└── README.md
```

---

# Prerequisites

Install the following before running the project:

- Node.js (v18+)
- MongoDB
- Redis

Check installation:

```
node -v
npm -v
```

---

# Backend Setup

### 1. Navigate to backend

```
cd backend
```

### 2. Install dependencies

```
npm install
```

### 3. Create environment file

Copy `.env.example` and rename it to `.env`.

Example configuration:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/coachcrm
JWT_SECRET=supersecret
REDIS_URL=redis://localhost:6379
GEMINI_API_KEY=your_gemini_api_key
```

### 4. Start MongoDB

```
mongod
```

### 5. Start Redis

```
redis-server
```

### 6. Run backend server

```
npm run dev
```

Backend will run at:

```
http://localhost:5000
```

---

# Frontend Setup

### 1. Navigate to frontend

```
cd frontend
```

### 2. Install dependencies

```
npm install
```

### 3. Run development server

```
npm run dev
```

Frontend will run at:

```
http://localhost:3000
```

---

# Main Features

- User Authentication (JWT)
- Lead Management (CRUD)
- Activity Tracking
- Dashboard Analytics
- MongoDB Aggregations
- Redis Caching
- AI Follow-up Generation (Gemini API)

---

# Example API Endpoints

### Register User

```
POST /auth/register
```

### Login

```
POST /auth/login
```

### Create Lead

```
POST /leads
```

### Get Leads

```
GET /leads
```

### Dashboard Analytics

```
GET /dashboard
```

---

# Running the Application

1. Start MongoDB
2. Start Redis
3. Run backend server
4. Run frontend server
5. Open:

```
http://localhost:3000
```

---

# Notes

- Store all sensitive keys inside `.env`
- Do not expose API keys in frontend
- Redis is used for caching and rate limiting AI calls

---
