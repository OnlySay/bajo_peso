import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { UserProfileService, UserProfile } from '../services/user-profile.service';

@Component({
  selector: 'app-setup',
  templateUrl: './setup.page.html',
  styleUrls: ['./setup.page.scss'],
  standalone: false,
})
export class SetupPage {

  constructor(
    private userProfile: UserProfileService,
    private navCtrl: NavController
  ) {}

  async onSave(profile: UserProfile): Promise<void> {
    this.userProfile.saveProfile(profile);
    await this.userProfile.setInitialSetupCompleted();
    this.navCtrl.navigateRoot('/tabs/tab1', { replaceUrl: true });
  }
}
