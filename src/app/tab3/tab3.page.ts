import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavController, ToastController } from '@ionic/angular';
import { UserProfileService } from '../services/user-profile.service';
import { ImcStateService } from '../services/imc-state.service';
import { WeightHistoryService } from '../services/weight-history.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page implements OnInit {

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userProfile: UserProfileService,
    private imcState: ImcStateService,
    private weightHistory: WeightHistoryService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {
    this.form = this.fb.group({
      peso: [null, [Validators.required, Validators.min(20), Validators.max(300)]],
      altura: [null, [Validators.required, Validators.min(0.5), Validators.max(2.5)]]
    });
  }

  ngOnInit(): void {
    const profile = this.userProfile.getProfileValue();
    if (profile.peso != null || profile.altura != null) {
      this.form.patchValue({
        peso: profile.peso,
        altura: profile.altura
      });
    }
  }

  ionViewWillEnter(): void {
    const profile = this.userProfile.getProfileValue();
    this.form.patchValue({
      peso: profile.peso ?? null,
      altura: profile.altura ?? null
    });
  }

  async updateState(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { peso, altura } = this.form.getRawValue();
    const p = Number(peso);
    const a = Number(altura);
    await this.weightHistory.addEntry(p, a);
    const profile = this.userProfile.getProfileValue();
    this.userProfile.saveProfile({ ...profile, peso: p, altura: a });
    this.imcState.update(p, a);
    const toast = await this.toastCtrl.create({
      message: 'Guardado con éxito',
      duration: 1500,
      position: 'top',
      icon: 'checkmark-circle',
      color: 'success'
    });
    await toast.present();
    toast.onDidDismiss().then(() => {
      this.navCtrl.navigateRoot('/tabs/tab1', { replaceUrl: false });
    });
  }
}
