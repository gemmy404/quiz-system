import {IsBoolean, IsNotEmpty, IsOptional} from "class-validator";

export class CreateOptionDto {
    @IsNotEmpty({message: 'Option text is required'})
    text: string;

    @IsOptional()
    @IsBoolean({message: 'Is correct must be a boolean'})
    isCorrect: boolean;
}