import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { SetupPage } from './setup.page';
import { SetupPageRoutingModule } from './setup-routing.module';
import { ConfigUsuarioFormModule } from '../components/config-usuario-form/config-usuario-form.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    ConfigUsuarioFormModule,
    SetupPageRoutingModule
  ],
  declarations: [SetupPage]
})
export class SetupPageModule {}
