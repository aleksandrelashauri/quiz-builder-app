import { Card, CardContent, Typography, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import Link from 'next/link';
import React from 'react';

interface QuizCardProps {
    id: number;
    title: string;
    questionCount: number;
    onDelete: (id: number) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ id, title, questionCount, onDelete }) => (
    <Card sx={{ mb: 2 }}>
        <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link href={`/quizzes/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="h6">
                    {title} ({questionCount})
                </Typography>
            </Link>
            <IconButton onClick={() => onDelete(id)}>
                <DeleteIcon color="error" />
            </IconButton>
        </CardContent>
    </Card>
);

export default QuizCard;
