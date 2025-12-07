import {ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface} from "class-validator";

@ValidatorConstraint({name: 'arrayRequired', async: false})
export class ArrayRequired implements ValidatorConstraintInterface {

    validate(value: any): boolean {
        if (value === undefined || value === null)
            return false;

        return Array.isArray(value);
    }

    defaultMessage(args: ValidationArguments): string {
        return `${args.property} is required and cannot be empty.`;
    }

}