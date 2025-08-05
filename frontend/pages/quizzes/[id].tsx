import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import api from '../../services/api';
import { Quiz } from '../../types/quiz';
import Layout from '../../components/Layout';
import { Typography, Box } from '@mui/material';

export default function QuizDetailPage() {
    const router = useRouter();
    const { id } = router.query;
    const [quiz, setQuiz] = useState<Quiz | null>(null);

    useEffect(() => {
        if (!id) return;
        api.get(`/quizzes/${id}`).then((res) => setQuiz(res.data));
    }, [id]);

    if (!quiz) return <Layout><Typography>Loading...</Typography></Layout>;

    return (
        <Layout>
            <Typography variant="h4" gutterBottom>{quiz.title}</Typography>
            {quiz.questions.map((q, i) => (
                <Box key={i} mb={2}>
                    <Typography variant="h6">{i + 1}. {q.text}</Typography>
                    <Typography variant="body2" color="textSecondary">Type: {q.type}</Typography>
                    {q.type === 'CHECKBOX' && q.options?.map((opt, idx) => (
                        <Typography key={idx} variant="body2">• {opt}</Typography>
                    ))}
                    <Typography variant="body2" color="primary">
                        Answer: {Array.isArray(q.answer) ? q.answer.join(', ') : q.answer}
                    </Typography>
                </Box>
            ))}
        </Layout>
    );
}
