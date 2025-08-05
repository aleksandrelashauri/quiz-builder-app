import React from 'react';

import {
    Box,
    TextField,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    FormGroup,
    FormControlLabel,
    Checkbox,
    Button,
    Typography,
    IconButton
} from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { Question } from '../types/quiz';
import DeleteIcon from '@mui/icons-material/Delete';

interface Props {
    index: number;
    onDelete: () => void;
}

export const QuestionForm: React.FC<Props> = ({ index, onDelete }) => {
    const { control, register, watch, setValue, formState: { errors } } = useFormContext<{ questions: Question[] }>();
    const type = watch(`questions.${index}.type`);
    const options = watch(`questions.${index}.options`) || [];
    const answer = watch(`questions.${index}.answer`);

    const handleAddOption = () => {
        setValue(`questions.${index}.options`, [...options, '']);
    };

    const handleOptionChange = (value: string, optionIndex: number) => {
        const newOptions = [...options];
        newOptions[optionIndex] = value;
        setValue(`questions.${index}.options`, newOptions);
    };

    return (
        <Box mb={4} border={1} borderColor="grey.300" p={3} borderRadius={2} position="relative">
            {/* Delete button */}
            <IconButton
                onClick={onDelete}
                sx={{ position: 'absolute', top: 8, right: 8 }}
                color="error"
                aria-label="delete question"
            >
                <DeleteIcon />
            </IconButton>

            <Typography variant="h6" mb={2}>
                Question #{index + 1}
            </Typography>

            {/* Question Text */}
            <TextField
                fullWidth
                label="Question Text"
                {...register(`questions.${index}.text`, { required: 'Question text is required' })}
                error={!!errors?.questions?.[index]?.text}
                helperText={errors?.questions?.[index]?.text?.message}
                sx={{ mb: 1 }}
            />

            {/* Question Type */}
            <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Type</InputLabel>
                <Controller
                    name={`questions.${index}.type`}
                    control={control}
                    defaultValue="BOOLEAN"
                    render={({ field }) => (
                        <Select {...field} label="Type">
                            <MenuItem value="BOOLEAN">Boolean</MenuItem>
                            <MenuItem value="INPUT">Input</MenuItem>
                            <MenuItem value="CHECKBOX">Checkbox</MenuItem>
                        </Select>
                    )}
                />
            </FormControl>

            {/* Options (only for CHECKBOX type) */}
            {type === 'CHECKBOX' && (
                <Box mb={2}>
                    <FormGroup>
                        {options.map((opt: string, idx: number) => (
                            <TextField
                                key={idx}
                                label={`Option ${idx + 1}`}
                                value={opt}
                                onChange={(e) => handleOptionChange(e.target.value, idx)}
                                sx={{ mb: 1 }}
                            />
                        ))}
                    </FormGroup>
                    <Button variant="outlined" onClick={handleAddOption}>
                        Add Option
                    </Button>
                </Box>
            )}

            {/* Answer Input */}
            <Controller
                name={`questions.${index}.answer`}
                control={control}
                defaultValue={type === 'CHECKBOX' ? [] : ''}
                rules={{ required: 'Answer is required' }}
                render={({ field }) => {
                    if (type === 'BOOLEAN') {
                        return (
                            <FormGroup row>
                                {['True', 'False'].map((label) => (
                                    <FormControlLabel
                                        key={label}
                                        control={
                                            <Checkbox
                                                checked={field.value === label}
                                                onChange={() => field.onChange(label)}
                                            />
                                        }
                                        label={label}
                                    />
                                ))}
                            </FormGroup>
                        );
                    }

                    if (type === 'INPUT') {
                        return (
                            <TextField
                                fullWidth
                                label="Correct Answer"
                                value={field.value}
                                onChange={(e) => field.onChange(e.target.value)}
                                sx={{ mt: 2 }}
                                error={!!errors?.questions?.[index]?.answer}
                                helperText={errors?.questions?.[index]?.answer?.message}
                            />
                        );
                    }

                    if (type === 'CHECKBOX') {
                        return (
                            <FormGroup>
                                {options.map((opt: string, idx: number) => (
                                    <FormControlLabel
                                        key={idx}
                                        control={
                                            <Checkbox
                                                checked={Array.isArray(field.value) && field.value.includes(opt)}
                                                onChange={(e) => {
                                                    const current = Array.isArray(field.value) ? field.value : [];
                                                    const next = e.target.checked
                                                        ? [...current, opt]
                                                        : current.filter((v) => v !== opt);
                                                    field.onChange(next);
                                                }}
                                            />
                                        }
                                        label={opt || `Option ${idx + 1}`}
                                    />
                                ))}
                            </FormGroup>
                        );
                    }

                    return <div />;
                }}
            />
        </Box>
    );
};
