import {QuestionType} from "../enums/question-type.enum";
import {IsEnum, IsNotEmpty, IsNumber, IsOptional, Min, Validate, ValidateNested} from "class-validator";
import {CreateOptionDto} from "./create-option.dto";
import {Type} from "class-transformer";
import {NonEmptyArrayValidator} from "../../common/validators/non-empty-array.validator";
import {ArrayRequired} from "../../common/validators/array-required.validator";

export class CreateQuestionDto {
    @IsNotEmpty({message: 'Question text is required'})
    text: string;

    @IsOptional()
    @IsEnum(QuestionType)
    questionType: QuestionType;

    @IsNumber({}, {message: 'Question time limit must be a number'})
    @Min(1, {message: 'Question time limit must be greater than 0'})
    timeLimit: number;

    @IsOptional()
    @IsNumber({}, {message: 'Points must be a positive integer'})
    @Min(1, {message: 'Points must be greater than 0'})
    points: number;

    @Validate(NonEmptyArrayValidator, {message: 'Options must be at least two'})
    @Validate(ArrayRequired)
    @ValidateNested()
    @Type(() => CreateOptionDto)
    options: CreateOptionDto[];
}