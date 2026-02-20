import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { UserProfileService, UserProfile } from '../services/user-profile.service';
import { WeightHistoryService } from '../services/weight-history.service';
import { ImcStateService } from '../services/imc-state.service';

@Component({
  selector: 'app-setup',
  templateUrl: './setup.page.html',
  styleUrls: ['./setup.page.scss'],
  standalone: false,
})
export class SetupPage {

  constructor(
    private userProfile: UserProfileService,
    private weightHistory: WeightHistoryService,
    private imcState: ImcStateService,
    private navCtrl: NavController
  ) {}

  async onSave(profile: UserProfile): Promise<void> {
    this.userProfile.saveProfile(profile);
    const p = profile.peso != null ? Number(profile.peso) : null;
    const a = profile.altura != null ? Number(profile.altura) : null;
    if (p != null && a != null && p >= 20 && p <= 300 && a >= 0.5 && a <= 2.5) {
      await this.weightHistory.addEntry(p, a);
      this.imcState.update(p, a);
    }
    await this.userProfile.setInitialSetupCompleted();
    this.navCtrl.navigateRoot('/tabs/tab1', { replaceUrl: true });
  }
}
