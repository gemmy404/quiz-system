import {Module} from '@nestjs/common';
import {QuizService} from './quiz.service';
import {QuizController} from './quiz.controller';
import {Question, QuestionSchema} from "./schemas/questions.schema";
import {Quiz, QuizSchema} from "./schemas/quizzes.schema";
import {MongooseModule} from "@nestjs/mongoose";
import {QuizMapper} from "./quiz.mapper";

@Module({
    imports: [
        MongooseModule.forFeature([
            {name: Quiz.name, schema: QuizSchema},
            {name: Question.name, schema: QuestionSchema},
        ]),
    ],
    controllers: [QuizController],
    providers: [QuizService, QuizMapper],
    exports: [QuizMapper]
})
export class QuizModule {
}
