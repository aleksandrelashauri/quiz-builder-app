# Quiz Builder - Frontend

This is the frontend of the Quiz Builder web application, built using **Next.js**, **TypeScript**, **React Hook Form**, and **Material UI**.

It allows users to:
- Create quizzes with multiple question types (Boolean, Text, Checkbox).
- View a list of created quizzes.
- Manage quizzes via a modern and user-friendly UI.

---

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **UI Library:** [Material UI](https://mui.com/)
- **Form Handling:** [React Hook Form](https://react-hook-form.com/)
- **HTTP Client:** [Axios](https://axios-http.com/)
- **Notification:** [React Toastify](https://fkhadra.github.io/react-toastify/)

---

## 📁 Project Structure

frontend/
├── components/ # Reusable UI components (Layout, QuestionForm, etc.)
├── pages/ # Next.js routing pages (create, quizzes, etc.)
├── services/ # Axios API configuration
├── types/ # TypeScript types for quiz and question data
├── public/ # Static files
└── styles/ # Global styles if needed


## 📦 Installation

### 1. Navigate to the frontend directory:

```bash
cd frontend
2. Install dependencies:
npm install
3. Configure API URL
Update the base URL in services/api.ts to match your backend server URL:

const api = axios.create({
  baseURL: 'http://localhost:3001', // or your deployed backend URL
});
🧪 Run the development server

npm run dev
Open http://localhost:3000 in your browser to use the app.

⚙️ Features
Responsive UI

Add/Edit/Delete multiple question types

Client-side form validation

Toast notifications

Auto-redirect after quiz creation

Fully typed with TypeScript

