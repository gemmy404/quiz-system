import {IsBoolean, IsNotEmpty, IsNumber, IsOptional, Validate, ValidateNested} from "class-validator";
import {CreateQuestionDto} from "./create-question.dto";
import {Type} from "class-transformer";
import {NonEmptyArrayValidator} from "../../common/validators/non-empty-array.validator";
import {ArrayRequired} from "../../common/validators/array-required.validator";

export class CreateQuizDto {
    @IsNotEmpty({message: 'Title is required'})
    title: string;

    @IsOptional()
    description: string;

    @IsNotEmpty({message: 'Total time is required'})
    @IsNumber({}, {message: 'Total time must be a number'})
    totalTime: number; // in minutes

    @IsNotEmpty({message: 'Total points is required'})
    @IsNumber({}, {message: 'Total points must be a number'})
    totalPoints: number;

    @IsOptional()
    @IsBoolean({message: 'Is published must be a boolean'})
    isPublished: boolean;

    @Validate(NonEmptyArrayValidator, {message: 'Questions must be at least one'})
    @Validate(ArrayRequired)
    @ValidateNested()
    @Type(() => CreateQuestionDto)
    questions: CreateQuestionDto[];
}