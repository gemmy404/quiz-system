import {Module, ValidationPipe} from '@nestjs/common';
import {ConfigModule} from "@nestjs/config";
import {MongooseModule} from "@nestjs/mongoose";
import {QuizModule} from './quiz/quiz.module';
import {QuizSubmissionModule} from "./quiz-submission/quiz-submission.module";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        MongooseModule.forRoot(process.env.DATABASE_URL!),
        QuizModule,
        QuizSubmissionModule,
    ],
    providers: [
        {
            provide: 'APP_PIPE',
            useValue: new ValidationPipe({whitelist: true, forbidNonWhitelisted: true, transform: true}),
        },
    ]
})
export class AppModule {
}
