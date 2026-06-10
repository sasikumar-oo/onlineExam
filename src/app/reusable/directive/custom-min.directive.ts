import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors } from '@angular/forms';

@Directive({
    selector: '[CustomMin]',
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: CustomMinDirective,
            multi: true
        }
    ]
})
export class CustomMinDirective {
    @Input() CustomMin!: number;

    validate(control: AbstractControl): ValidationErrors | null {
        const value = control.value;
        if (value !== null && value !== undefined && value < this.CustomMin) {
            return { CustomMin: { requiredMin: this.CustomMin, actual: value } };
        }
        return null;
    }
}
