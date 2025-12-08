import {IsNumber, Validate, ValidateNested} from "class-validator";
import {Type} from "class-transformer";
import {AnswerDto} from "./answer.dto";
import {ArrayRequired} from "../../common/validators/array-required.validator";

export class SubmitAnswerDto {
    @IsNumber()
    userId: number; // Any fake id, because there is no auth to get from token

    @Validate(ArrayRequired)
    @ValidateNested()
    @Type(() => AnswerDto)
    answers: AnswerDto[];
}