import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Types} from "mongoose";
import {Question} from "../../quiz/schemas/questions.schema";
import {Option} from "../../quiz/schemas/options.schema";

@Schema()
export class UserAnswer {
    @Prop({
        required: true,
        type: Types.ObjectId,
        ref: Question.name
    })
    question: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: Option.name
    })
    selectedOption: Types.ObjectId;

    @Prop({
        default: false
    })
    isCorrect: boolean;
}

export const UserAnswerSchema = SchemaFactory.createForClass(UserAnswer);
