import {QuestionType} from "../enums/question-type.enum";

export interface QuestionResponseDto {
    questionId: string;
    text: string;
    questionType: QuestionType;
    timeLimit: number;
    points: number;
    options: {
        optionId: string;
        text: string;
        isCorrect: boolean | null;
    } | null;
    selectedOptionId: string | null;
}