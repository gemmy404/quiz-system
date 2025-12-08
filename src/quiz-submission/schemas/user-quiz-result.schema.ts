import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Types} from "mongoose";
import {Quiz} from "../../quiz/schemas/quizzes.schema";
import {UserAnswer, UserAnswerSchema} from "./user-answer.schema";

@Schema({timestamps: true})
export class UserQuizResult {
    @Prop({
        required: true
    })
    userId: number; // fake id for testing

    @Prop({
        required: true,
        type: Types.ObjectId,
        ref: Quiz.name
    })
    quiz: Types.ObjectId;

    @Prop({
        required: true
    })
    score: number;

    @Prop({
        required: true,
        type: [UserAnswerSchema],
    })
    userAnswers: UserAnswer[];
}

export const UserQuizResultSchema = SchemaFactory.createForClass(UserQuizResult);