import {Body, Controller, Get, Param, Post} from '@nestjs/common';
import {QuizService} from './quiz.service';
import {CreateQuizDto} from "./dto/create-quiz.dto";

@Controller('api/v1/quizzes')
export class QuizController {
    constructor(private readonly quizService: QuizService) {
    }

    @Post()
    createQuiz(@Body() createQuizDto: CreateQuizDto) {
        return this.quizService.createQuiz(createQuizDto);
    }

    @Get()
    findAllQuizzes() {
        return this.quizService.findAllQuizzes();
    }

    @Get(':id/questions')
    findQuestionsByQuizId(@Param('id') id: string) {
        return this.quizService.findQuestionsByQuizId(id);
    }
}
