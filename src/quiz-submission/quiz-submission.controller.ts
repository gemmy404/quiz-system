import {Body, Controller, Get, Param, Post} from '@nestjs/common';
import {QuizSubmissionService} from './quiz-submission.service';
import {SubmitAnswerDto} from "./dto/submit-answer.dto";
import {ParseObjectIdPipe} from "@nestjs/mongoose";
import {ApiTags} from "@nestjs/swagger";

@ApiTags('Quiz Submission Controller')
@Controller('api/v1/quizzes')
export class QuizSubmissionController {

    constructor(private readonly quizSubmissionService: QuizSubmissionService) {
    }

    @Post(':id/submit')
    submitAnswers(@Param('id', ParseObjectIdPipe) id: string, @Body() submitAnswerDto: SubmitAnswerDto) {
        return this.quizSubmissionService.submitQuiz(id, submitAnswerDto);
    }

    @Get(':id/submissions')
    getQuizSubmissions(@Param('id', ParseObjectIdPipe) id: string) {
        return this.quizSubmissionService.getQuizSubmissions(id);
    }

    @Get(':quizId/submissions/:submissionId')
    getUserAnswers(
        @Param('quizId', ParseObjectIdPipe) quizId: string,
        @Param('submissionId', ParseObjectIdPipe
        ) submissionId: string) {
        return this.quizSubmissionService.getUserAnswers(quizId, submissionId);
    }
}
