import {Module} from '@nestjs/common';
import {QuizSubmissionService} from './quiz-submission.service';
import {QuizSubmissionController} from './quiz-submission.controller';
import {MongooseModule} from "@nestjs/mongoose";
import {UserQuizResult, UserQuizResultSchema} from "./schemas/user-quiz-result.schema";
import {Quiz, QuizSchema} from "../quiz/schemas/quizzes.schema";
import {Question, QuestionSchema} from "../quiz/schemas/questions.schema";
import {QuizSubmissionMapper} from "./quiz-submission.mapper";
import {QuizModule} from "../quiz/quiz.module";

@Module({
    imports: [
        MongooseModule.forFeature([
            {name: UserQuizResult.name, schema: UserQuizResultSchema},
            {name: Quiz.name, schema: QuizSchema},
            {name: Question.name, schema: QuestionSchema},
        ]),
        QuizModule,
    ],
    controllers: [QuizSubmissionController],
    providers: [QuizSubmissionService, QuizSubmissionMapper],
})
export class QuizSubmissionModule {
}
