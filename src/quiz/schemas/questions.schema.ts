import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Types} from "mongoose";
import {QuestionType} from "../enums/question-type.enum";
import {Quiz} from "./quizzes.schema";
import {Option, OptionSchema} from "./options.schema";

@Schema({timestamps: true})
export class Question {
    @Prop({
        required: true,
        type: Types.ObjectId,
        ref: Quiz.name
    })
    quiz: Types.ObjectId;

    @Prop({
        required: true
    })
    text: string;

    @Prop({
        enum: QuestionType,
        default: QuestionType.MCQ
    })
    questionType: QuestionType;

    @Prop({
        required: true,
    })
    timeLimit: number;

    @Prop({
        default: 1,
        min: 1,
    })
    points: number;

    @Prop({
        required: true,
        type: [OptionSchema],
    })
    options: Option[];
}

export const QuestionSchema = SchemaFactory.createForClass(Question);