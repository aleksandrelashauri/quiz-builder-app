import React from 'react';
import Layout from '../components/Layout';
import { useForm, FormProvider, useFieldArray } from 'react-hook-form';
import { Quiz } from '../types/quiz';
import { Button, Typography } from '@mui/material';
import { QuestionForm } from '../components/QuestionForm';
import api from '../services/api';
import { useRouter } from 'next/router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function CreateQuizPage() {
    const router = useRouter();

    // Enable validation onChange for realtime feedback

    const methods = useForm<Quiz>({
        mode: 'onChange',
        defaultValues: { title: '', questions: [] }
    });

    const { handleSubmit, control, register, formState: { isValid }, watch } = methods;

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'questions',
    });

    // Watch questions to disable submit if none exist
    const questions = watch('questions');

    const onSubmit = async (data: Quiz) => {
        try {
            await api.post('/quizzes', data);
            toast.success('🎉 Quiz created successfully!', {
                position: 'top-right',
                autoClose: 1000,
                onClose: () => router.push('/quizzes'),
            });
        } catch (error) {
            toast.error('❌ Failed to create quiz');
        }
    };

    // Disable submit if form invalid or no questions added
    const isSubmitDisabled = !isValid || questions.length === 0;

    return (
        <Layout>
            <ToastContainer />
            <Typography variant="h4" color="primary" gutterBottom>
                Create Quiz
            </Typography>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <Typography sx={{ mt: 2 }}>Quiz Title:</Typography>
                    <input
                        {...register('title', { required: 'Quiz title is required' })}
                        placeholder="Enter quiz title"
                        style={{ width: '100%', padding: 8, marginBottom: 16 }}
                    />
                    {fields.map((f, index) => (
                        <QuestionForm
                            key={f.id}
                            index={index}
                            onDelete={() => remove(index)}
                        />
                    ))}
                    <Button
                        variant="outlined"
                        onClick={() => append({ text: '', type: 'BOOLEAN', answer: '' })}
                        sx={{ mr: 2 }}
                    >
                        Add Question
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isSubmitDisabled}
                    >
                        Submit Quiz
                    </Button>
                </form>
            </FormProvider>
        </Layout>
    );
}
