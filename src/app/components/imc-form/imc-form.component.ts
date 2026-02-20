import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ImcStateService } from '../../services/imc-state.service';

@Component({
  selector: 'app-imc-form',
  templateUrl: './imc-form.component.html',
  styleUrls: ['./imc-form.component.scss'],
  standalone: false,
})
export class ImcFormComponent {

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private imcState: ImcStateService
  ) {
    this.form = this.fb.group({
      peso: [null, [Validators.required, Validators.min(20), Validators.max(300)]],
      altura: [null, [Validators.required, Validators.min(0.5), Validators.max(2.5)]]
    });
  }

  calculate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { peso, altura } = this.form.getRawValue();
    this.imcState.update(Number(peso), Number(altura));
  }

  clear(): void {
    this.form.reset();
    this.imcState.clear();
  }
}
