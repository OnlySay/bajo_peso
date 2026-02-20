import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ConfigUsuarioFormComponent } from './config-usuario-form.component';

@NgModule({
  declarations: [ConfigUsuarioFormComponent],
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
  exports: [ConfigUsuarioFormComponent]
})
export class ConfigUsuarioFormModule {}
