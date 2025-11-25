MERN Minor Project - Student Course & Assignment Management
Author: Your Name - Roll No

This project contains a full MERN stack app (backend + frontend).
Use VS Code as your editor (you said you have it). Follow steps below to run locally.

Requirements (install before starting):
1. Node.js (v14+) and npm — https://nodejs.org/
2. MongoDB Community Server OR use MongoDB Atlas (cloud). If local, start mongod service.
3. VS Code (you already have it). Recommended extensions: ESLint, Prettier, REST Client (optional).
4. Git (optional) to clone repo.

Folder structure (important):
/server  -> Express backend (API)
/client  -> React frontend
/docs/report.html -> printable project report
/.env.example -> environment variables example (server/.env.example)

Quick start (copy-paste commands, run in VS Code Terminal)
1. Open this folder in VS Code.
2. Open integrated terminal (Ctrl+`).
3. Start backend:
   cd server
   npm install
   # create .env file: copy .env.example and update MONGO_URI and JWT_SECRET
   # For local MongoDB use: MONGO_URI=mongodb://localhost:27017/minor_project
   cp .env.example .env   # or create manually on Windows
   # Run seed to create sample users:
   npm run seed
   npm start
4. Start frontend (new terminal):
   cd client
   npm install
   npm start
5. App should be:
   Backend: http://localhost:5000
   Frontend: http://localhost:3000

Default sample accounts (created by seed script):
- Instructor: instructor@college.com / pass123
- Student: student@college.com / pass123

If you use MongoDB Atlas, set MONGO_URI in server/.env to the Atlas connection string.
If any error occurs, copy the terminal error here and I'll tell you exact fix.
