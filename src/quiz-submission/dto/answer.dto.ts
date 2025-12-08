import {IsMongoId, IsNotEmpty, IsOptional} from "class-validator";

export class AnswerDto {
    @IsNotEmpty({message: 'Question id is required'})
    @IsMongoId({message: 'Question id is not a valid ID'})
    questionId: string;

    @IsOptional()
    selectedOptionId: string;
}