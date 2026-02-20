import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserProfile, UserProfileService } from '../../services/user-profile.service';

@Component({
  selector: 'app-config-usuario-form',
  templateUrl: './config-usuario-form.component.html',
  styleUrls: ['./config-usuario-form.component.scss'],
  standalone: false,
})
export class ConfigUsuarioFormComponent implements OnChanges {

  @Input() initialProfile: UserProfile | null = null;
  @Input() primaryButtonText = 'Save';
  @Input() readOnly = false;
  @Output() submit = new EventEmitter<UserProfile>();

  public darkmode = false;

  form: FormGroup;

  constructor(private fb: FormBuilder, private userProfile: UserProfileService) {

    this.darkmode = this.userProfile.getConfigAppValue().darkmode;
    
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido: ['', [Validators.required, Validators.minLength(2)]],
      edad: [null, [Validators.required, Validators.min(1), Validators.max(120)]],
      peso: [null, [Validators.required, Validators.min(20), Validators.max(300)]],
      altura: [null, [Validators.required, Validators.min(0.5), Validators.max(2.5)]],
      correo: ['', [Validators.required, Validators.email]]
    });

  }

  ngOnChanges(): void {
    if (this.initialProfile) {
      this.form.patchValue({
        nombre: this.initialProfile.nombre ?? '',
        apellido: this.initialProfile.apellido ?? '',
        edad: this.initialProfile.edad,
        peso: this.initialProfile.peso,
        altura: this.initialProfile.altura,
        correo: this.initialProfile.correo ?? ''
      });
    }
  }

  changeDarkmode(event: { detail: { checked: boolean } }): void {
    const checked = event.detail?.checked ?? false;
    this.darkmode = checked;
    this.userProfile.setConfigApp({ darkmode: checked });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.submit.emit({
      nombre: value.nombre.trim(),
      apellido: value.apellido.trim(),
      edad: value.edad ? Number(value.edad) : null,
      peso: value.peso ? Number(value.peso) : null,
      altura: value.altura ? Number(value.altura) : null,
      correo: (value.correo || '').trim()
    });
  }
}
