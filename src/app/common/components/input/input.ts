import { Component, input, model, NgModule } from '@angular/core';
import { ControlContainer, FormsModule, NgForm } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';

export type InputType = 'text' | 'number' | 'date' | 'time' | 'email' | 'password' | 'checkbox';
export type SizeType = 'tiny' | 'small' | 'medium' |'large';

@Component({
  imports: [MatIcon, FormsModule],
  selector: 'app-input',
  styleUrl: './input.css',
  templateUrl: './input.html',
  viewProviders: [{ provide: ControlContainer, useExisting: NgForm }]
})
export class Input {
  label = input.required<string>();
  name = input.required<string>();
  type = input<InputType>('number');
  helpText = input<string>();
  required = input<boolean>(false);
  min = input<number>(0);
  size = input<SizeType>('small');
  value = model<number| string | boolean | undefined | null>(null);
  placeholder = input<string>();
  increments = input<number[]>();

  decreaseBy(amount: number) {
    if (this.value() === null || this.value() === undefined) {
      this.value.set(0);
    } else {
      this.value.set(this.value() as number - amount);
      if(this.value() as number < this.min()) {
        this.value.set(this.min());
      }
    }
  }

  increaseBy(amount: number) {
    if (this.value() === null || this.value() === undefined) {
      this.value.set(amount);
    } else {
      this.value.set(this.value() as number + amount);
      if(this.value() as number < this.min()) {
        this.value.set(this.min());
      }
    }
  }
}
