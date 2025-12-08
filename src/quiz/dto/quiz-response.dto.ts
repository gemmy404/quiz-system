export interface QuizResponseDto {
    id: string;
    title: string;
    description: string | null;
    timePerQuestion: number;
    isPublished: boolean;
    totalTime: number;
    totalPoints: number;
    numberOfQuestions: number;
}