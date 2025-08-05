import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import QuizCard from '../../components/QuizCard';
import api from '../../services/api';

interface QuizSummary {
    id: number;
    title: string;
    questionCount: number;
}

export default function QuizListPage() {
    const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);

    const load = async () => {
        const res = await api.get('/quizzes');
        setQuizzes(res.data);
    };
    const handleDelete = async (id: number) => {
        await api.delete(`/quizzes/${id}`);
        setQuizzes(prev => prev.filter(q => q.id !== id));
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <Layout>
            {quizzes.map((q) => (
                <QuizCard key={q.id} {...q} onDelete={handleDelete} />
            ))}
        </Layout>
    );
}
