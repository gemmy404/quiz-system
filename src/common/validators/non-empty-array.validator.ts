import {ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface} from "class-validator";

@ValidatorConstraint({name: "nonEmptyArray", async: false,})
export class NonEmptyArrayValidator implements ValidatorConstraintInterface {

    validate(value: any, args: ValidationArguments): boolean {
        if (value === undefined || value === null)
            return false;

        return args.property === 'options' ? value.length > 1 : value.length > 0;
    }

    defaultMessage(args: ValidationArguments): string {
        return `The array ${args.property} must contain at least one item`;
    }
}