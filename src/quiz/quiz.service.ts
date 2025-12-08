import {BadRequestException, Injectable} from '@nestjs/common';
import {InjectModel} from "@nestjs/mongoose";
import {Quiz} from "./schemas/quizzes.schema";
import {Model, Types} from "mongoose";
import {CreateQuizDto} from "./dto/create-quiz.dto";
import {Question} from "./schemas/questions.schema";
import {AppResponse} from "../common/dto/app-response.dto";
import {QuizResponseDto} from "./dto/quiz-response.dto";
import {QuizMapper} from "./quiz.mapper";
import {QuestionResponseDto} from "./dto/question-response.dto";

@Injectable()
export class QuizService {

    constructor(
        @InjectModel(Quiz.name) private readonly quizModel: Model<Quiz>,
        @InjectModel(Question.name) private readonly questionModel: Model<Question>,
        private readonly quizMapper: QuizMapper,
    ) {
    }

    async createQuiz(createQuizDto: CreateQuizDto) {
        let questionsTotalPoints = 0, questionsTotalTime = 0;
        createQuizDto.questions.forEach((question) => {
            questionsTotalTime += question.timeLimit;
            questionsTotalPoints += question.points;
        });

        if (questionsTotalTime !== createQuizDto.totalTime) {
            throw new BadRequestException('Sum time for each question does not equal the total quiz time');
        }

        if (questionsTotalPoints !== createQuizDto.totalPoints) {
            throw new BadRequestException('Sum points for each question does not equal the total quiz points');
        }

        const createdQuiz = await this.quizModel.create({
            ...createQuizDto, numberOfQuestions: createQuizDto.questions.length,
        });

        const questionsRequest = createQuizDto.questions
            .map((question) => ({
                ...question,
                quiz: createdQuiz._id,
                options: question.options
            }));
        await this.questionModel.insertMany(questionsRequest);

        const appResponse: AppResponse<QuizResponseDto> = {
            status: 'Success',
            data: this.quizMapper.toQuizResponse({...createdQuiz, numberOfQuestions: createQuizDto.questions.length}),
        };
        return appResponse;
    }

    async findAllQuizzes() {
        const savedQuizzed = await this.quizModel
            .find({isPublished: true})
            .sort({createdAt: -1});

        const appResponse: AppResponse<QuizResponseDto[]> = {
            status: 'Success',
            data: savedQuizzed.map(this.quizMapper.toQuizResponse),
        };
        return appResponse;
    }

    async findQuestionsByQuizId(quizId: string) {
        const questions = await this.questionModel
            .find({quiz: new Types.ObjectId(quizId)}, {"options.isCorrect": 0});

        const appResponse: AppResponse<QuestionResponseDto[]> = {
            status: 'Success',
            data: questions.map(this.quizMapper.toQuestionResponse),
        };
        return appResponse;
    }
}
