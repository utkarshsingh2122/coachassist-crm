
# Backend Setup Guide

1. Install dependencies

npm install

2. Create .env file

Copy `.env.example` and rename to `.env`

Fill values:

PORT=5000
MONGO_URI=mongodb://localhost:27017/coachcrm
JWT_SECRET=supersecret
REDIS_URL=redis://localhost:6379
GEMINI_API_KEY=your_gemini_key

3. Start MongoDB

mongod

4. Start Redis

redis-server

5. Run backend

npm run dev

Backend URL
http://localhost:5000
