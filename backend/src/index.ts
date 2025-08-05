import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();
const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

app.use(cors({
    origin: process.env.CORS_ORIGIN || '*', // use '*' only during development
}));
app.use(express.json());

// Create Quiz
app.post('/quizzes', async (req, res) => {
    try {
        const { title, questions } = req.body;

        const quiz = await prisma.quiz.create({
            data: {
                title,
                questions: {
                    create: questions.map((q: any) => ({
                        text: q.text,
                        type: q.type,
                        options: q.options ? JSON.stringify(q.options) : null,
                        answer: Array.isArray(q.answer) ? JSON.stringify(q.answer) : q.answer,
                    })),
                },
            },
            include: { questions: true },
        });

        res.status(201).json(quiz);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create quiz' });
    }
});

// Get all quizzes
app.get('/quizzes', async (req, res) => {
    try {
        const quizzes = await prisma.quiz.findMany({
            include: { _count: { select: { questions: true } } },
        });

        const formatted = quizzes.map(q => ({
            id: q.id,
            title: q.title,
            questionCount: q._count.questions,
        }));

        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch quizzes' });
    }
});

// Get single quiz
app.get('/quizzes/:id', async (req, res) => {
    try {
        const quiz = await prisma.quiz.findUnique({
            where: { id: Number(req.params.id) },
            include: { questions: true },
        });

        if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

        res.json({
            id: quiz.id,
            title: quiz.title,
            questions: quiz.questions.map(q => ({
                ...q,
                options: q.options ? JSON.parse(q.options) : null,
                answer: (() => {
                    try {
                        return JSON.parse(q.answer);
                    } catch {
                        return q.answer;
                    }
                })(),
            })),
        });
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch quiz' });
    }
});

// Delete quiz
app.delete('/quizzes/:id', async (req, res) => {
    try {
        await prisma.quiz.delete({ where: { id: Number(req.params.id) } });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete quiz' });
    }
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
