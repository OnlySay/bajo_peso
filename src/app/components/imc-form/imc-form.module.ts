import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ImcFormComponent } from './imc-form.component';

@NgModule({
  declarations: [ImcFormComponent],
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
  exports: [ImcFormComponent]
})
export class ImcFormModule {}
