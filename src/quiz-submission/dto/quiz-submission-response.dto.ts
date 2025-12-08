export interface QuizSubmissionResponseDto {
    id: string;
    userId: string;
    quizId: string;
    score: number;
    submittedAt: Date;
}