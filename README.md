# 🧠 Quiz Builder App

This is a full-stack Quiz Builder application that allows users to create quizzes with multiple question types (text, boolean, checkbox), manage them, and take them. Built with:

- **Frontend**: Next.js, TypeScript, React Hook Form, Material UI
- **Backend**: Node.js, Express, TypeScript, Prisma, SQLite/PostgreSQL

---

## 📁 Project Structure

quiz-builder-app/
├── backend/ # Node.js + Express + Prisma API
├── frontend/ # Next.js + React + MUI client app
├── .gitignore
└── README.md
---

## 🚀 Getting Started

### ⚙️ Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- PostgreSQL or SQLite (default is SQLite for development)

---

## ▶️ Running the Project Locally

### 1. Clone the Repository

```bash
git clone https://github.com/aleksandrelashauri/quiz-builder-app.git
cd quiz-builder-app
2. Setup the Backend

cd backend
npm install
⚙️ Environment Setup
Create a .env file in backend/:
DATABASE_URL="file:./dev.db"
PORT=4000
📦 Run Migrations

npx prisma migrate dev --name init
▶️ Start Backend Server

npm run dev
Backend is now running on http://localhost:4000.

3. Setup the Frontend

cd ../frontend
npm install
⚙️ Environment Setup
Create a .env.local in frontend/:

NEXT_PUBLIC_API_URL=http://localhost:3000
▶️ Start Frontend Dev Server

npm run dev
Frontend is now running on http://localhost:3000.

💡 Features
Quiz creation wizard (auto-routed from homepage if no quizzes exist)

Question types:

Text Input

True/False (Boolean)

Checkbox (Multiple Choice)

Form validation and error handling

REST API for quizzes & questions

Responsive design using Material UI

🛠️ Technologies Used
Frontend
Next.js
React Hook Form
Material UI
TypeScript

Backend
Express
Prisma ORM
TypeScript
SQLite/PostgreSQL

🐞 Scripts
Backend

npm run dev         # Run Express server in dev mode
npm run build       # Build for production
npx prisma studio   # Browse the DB in GUI
Frontend

npm run dev         # Start Next.js dev server
npm run build       # Build for production
npm start           # Start Next.js server (after build)



📄 License
This project is licensed under the MIT License.

🤝 Acknowledgements
Thanks to all libraries and tools used in this project!

🧑‍💻 Author
@AleksandreLashauri