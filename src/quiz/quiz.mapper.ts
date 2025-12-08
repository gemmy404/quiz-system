import {Injectable} from "@nestjs/common";
import {QuizResponseDto} from "./dto/quiz-response.dto";
import {QuestionResponseDto} from "./dto/question-response.dto";

@Injectable()
export class QuizMapper {

    toQuizResponse(quiz: any): QuizResponseDto {
        return {
            id: quiz._doc._id,
            title: quiz._doc.title,
            description: quiz._doc.description || null,
            timePerQuestion: quiz._doc.timePerQuestion,
            isPublished: quiz._doc.isPublished,
            totalTime: quiz._doc.totalTime,
            totalPoints: quiz._doc.totalPoints,
            numberOfQuestions: quiz.numberOfQuestions,
        };
    }

    toQuestionResponse(question: any): QuestionResponseDto {
        const optionResponse = question.options.map(QuizMapper.toOptionResponse);
        return {
            questionId: question._id,
            text: question.text,
            questionType: question.questionType,
            timeLimit: question.timeLimit,
            points: question.points,
            options: optionResponse || null,
            selectedOptionId: question.selectedOptionId || null,
        };
    }

    private static toOptionResponse(option: any) {
        const isCorrect = option.isCorrect === undefined ? null : option.isCorrect;
        return {
            optionId: option._id,
            text: option.text,
            isCorrect: isCorrect,
        };
    }
}