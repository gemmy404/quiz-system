import {AnswerDto} from "./dto/answer.dto";
import {Types} from "mongoose";

export class QuizSubmissionUtils {

    private constructor() {
    }

    static calculateQuizScore(savedQuestions: any, answers: AnswerDto[]) {
        let score: number = 0;
        const questionCorrectnessMap = new Map<string, boolean>();

        const answersMap = new Map(
            answers.map((ans: AnswerDto) => [ans.questionId, ans])
        );

        for (const question of savedQuestions) {
            const qid: string = question._id.toString();

            const answer: AnswerDto | undefined = answersMap.get(qid);
            if (!answer) {
                questionCorrectnessMap.set(qid, false);
                continue;
            }

            const isCorrect: boolean = question.options.some(
                (opt: any) => opt._id.toString() === answer.selectedOptionId && opt.isCorrect
            );
            if (isCorrect) {
                score += question.points;
            }

            questionCorrectnessMap.set(qid, isCorrect);
        }

        return {score, questionCorrectnessMap};
    }

    static buildUserAnswers(answers: AnswerDto[], questionCorrectnessMap: Map<string, boolean>) {
        const userAnswers: any = [];
        answers.forEach((answer: any) => {
            const selectedOptionId = answer.selectedOptionId ?
                new Types.ObjectId(answer.selectedOptionId) : null;
            userAnswers.push({
                question: new Types.ObjectId(answer.questionId),
                selectedOption: selectedOptionId,
                isCorrect: questionCorrectnessMap.get(answer.questionId),
            });
        });
        return userAnswers;
    }
}