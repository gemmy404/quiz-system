import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";


@Schema({timestamps: true})
export class Quiz {
    @Prop({
        required: true
    })
    title: string;

    @Prop({
        required: false
    })
    description: string;

    @Prop({
        required: true,
    })
    totalTime: number; // in minutes

    @Prop({
        required: true,
    })
    totalPoints: number;

    @Prop({
        required: true,
    })
    numberOfQuestions: number;

    @Prop({
        default: false,
    })
    isPublished: boolean;
}

export const QuizSchema = SchemaFactory.createForClass(Quiz);