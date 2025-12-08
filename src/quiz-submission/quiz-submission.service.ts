import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {InjectModel} from "@nestjs/mongoose";
import {UserQuizResult} from "./schemas/user-quiz-result.schema";
import {Model} from "mongoose";
import {SubmitAnswerDto} from "./dto/submit-answer.dto";
import {Quiz} from "../quiz/schemas/quizzes.schema";
import {Question} from "../quiz/schemas/questions.schema";
import {QuizSubmissionUtils} from "./quiz-submission.utils";
import {AppResponse} from "../common/dto/app-response.dto";
import {QuizSubmissionMapper} from "./quiz-submission.mapper";
import {QuizSubmissionResponseDto} from "./dto/quiz-submission-response.dto";
import {QuizMapper} from "../quiz/quiz.mapper";

@Injectable()
export class QuizSubmissionService {

    constructor(
        @InjectModel(UserQuizResult.name) private readonly userQuizResultModel: Model<UserQuizResult>,
        @InjectModel(Quiz.name) private readonly quizModel: Model<Quiz>,
        @InjectModel(Question.name) private readonly questionModel: Model<Question>,
        private readonly quizSubmissionMapper: QuizSubmissionMapper,
        private readonly quizMapper: QuizMapper,
    ) {
    }

    async submitQuiz(quizId: string, submitAnswerDto: SubmitAnswerDto) {
        const {userId, answers} = submitAnswerDto;
        const attempt = await this.userQuizResultModel.findOne({
            userId,
            quiz: quizId,
        });
        if (attempt) {
            throw new BadRequestException('You already submitted the quiz');
        }

        const savedQuiz = await this.quizModel.findOne({_id: quizId});
        if (!savedQuiz) {
            throw new NotFoundException('Quiz not found');
        }

        const savedQuestions = await this.questionModel
            .find({quiz: quizId})
            .sort({createdAt: 1});

        const {score, questionCorrectnessMap} = QuizSubmissionUtils.calculateQuizScore(savedQuestions, answers);
        const userAnswers = QuizSubmissionUtils.buildUserAnswers(answers, questionCorrectnessMap);

        const requestedQuizResult = {
            userId,
            quiz: quizId,
            score,
            userAnswers,
        };

        await this.userQuizResultModel.create(requestedQuizResult);

        const appResponse: AppResponse<{ score: number }> = {
            status: 'Success',
            data: {score}
        }
        return appResponse;
    }

    async getQuizSubmissions(quizId: string) {
        const savedQuizResults = await this.userQuizResultModel
            .find({quiz: quizId}, {'userAnswers': 0})
            .sort({createdAt: -1});
        if (!savedQuizResults) {
            throw new NotFoundException('Quiz not found');
        }

        const appResponse: AppResponse<QuizSubmissionResponseDto[]> = {
            status: 'Success',
            data: savedQuizResults.map(this.quizSubmissionMapper.toQuizSubmissionResponse),
        }
        return appResponse;
    }

    async getUserAnswers(quizId: string, submissionId: string) {
        const savedQuiz = await this.quizModel.findById(quizId);
        if (!savedQuiz) {
            throw new NotFoundException('Quiz not found');
        }

        const savedQuestions = await this.questionModel
            .find({quiz: quizId})
            .sort({createdAt: 1});
        const userQuizResults = await this.userQuizResultModel
            .findOne({
                _id: submissionId,
                quiz: quizId,
            }); // Must find by submissionId and userId and quizId
        if (!userQuizResults) {
            throw new NotFoundException('You have not submitted any answers for this quiz yet');
        }

        const answersMap = new Map(
            userQuizResults.userAnswers.map((ans: any) => [ans.question.toString(), ans])
        );

        const result: any = [];
        for (const question of savedQuestions) {
            const qid: string = question._id.toString();
            const answer = answersMap.get(qid);

            result.push({
                _id: qid,
                quiz: quizId,
                text: question.text,
                questionType: question.questionType,
                timeLimit: question.timeLimit,
                points: question.points,
                options: question.options,
                selectedOptionId: answer.selectedOption,
            });
        }

        const appResponse: AppResponse<any> = {
            status: 'Success',
            data: {
                quiz: {quizId, score: userQuizResults.score},
                questions: result.map(this.quizMapper.toQuestionResponse)
            },
        }
        return appResponse;
    }
}
