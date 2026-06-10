import { Directive, Input, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
    selector: '[customMax]',
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: forwardRef(() => CustomMaxDirective),
            multi: true
        }
    ]
})
export class CustomMaxDirective implements Validator {
    @Input('customMax') maxValue!: number; // Get max value from input

    validate(control: AbstractControl): ValidationErrors | null {
        if (control.value !== null && control.value > this.maxValue) {
            return { customMax: { max: this.maxValue, actual: control.value } };
        }
        return null; // Valid input
    }
}
