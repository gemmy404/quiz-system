import {Injectable} from "@nestjs/common";
import {QuizSubmissionResponseDto} from "./dto/quiz-submission-response.dto";

@Injectable()
export class QuizSubmissionMapper {

    toQuizSubmissionResponse(quizSubmission: any): QuizSubmissionResponseDto {
        return {
            id: quizSubmission._id,
            userId: quizSubmission.userId,
            quizId: quizSubmission.quiz,
            score: quizSubmission.score,
            submittedAt: quizSubmission.createdAt,
        };
    }

    // toQuestionResultResponse(questionsAndSelectedAnswer: any) {
    //     return {
    //         ...questionsAndSelectedAnswer,
    //     }
    // }

}