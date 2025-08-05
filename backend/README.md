# Quiz Builder - Backend

This is the backend of the **Quiz Builder** application, built using **Node.js**, **Express**, **TypeScript**, **Prisma**, and **SQLite**.

It provides a REST API for managing:
- Quizzes
- Questions (boolean, input, and checkbox types)

---

## ⚙️ Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **ORM:** Prisma
- **Database:** SQLite (file-based, for local dev)

---

## 📁 Project Structure

backend/
├── src/
│ ├── index/ # Logic to handle requests
├── prisma/
│ ├── schema.prisma # Prisma schema
│ └── dev.db # SQLite DB file (auto-generated)
├── .env # Environment variables
└── package.json

---

## 🔧 Installation

### 1. Navigate to the backend directory:

```bash
cd backend
2. Install dependencies:
npm install
🛠️ Set up the database
1. Generate Prisma client:
npx prisma generate
2. Apply schema and create the database:
npx prisma migrate dev --name init
🚀 Start the server

npm run dev
The server will run at:
👉 http://localhost:4000

🔌 API Endpoints
Method	Endpoint	Description
GET	/quizzes	List all quizzes
POST	/create	Create a new quiz
GET	/quizzes/:id	Get quiz by ID
DELETE	/quizzes/:id	Delete a quiz and its questions

📄 Prisma Schema
The schema is defined in prisma/schema.prisma and includes models for:

Quiz

Question

CheckboxOption
