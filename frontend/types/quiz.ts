export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

export interface Question {
    text: string;
    type: QuestionType;
    options?: string[];
    answer: string | string[];
}

export interface Quiz {
    id?: number;
    title: string;
    questions: Question[];
}
