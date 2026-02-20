import { Component, OnInit, OnDestroy } from '@angular/core';
import { UserProfileService } from './services/user-profile.service';
import { WeightHistoryService } from './services/weight-history.service';
import { ImcStateService } from './services/imc-state.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit, OnDestroy {

  darkMode = false;
  private sub?: Subscription;

  constructor(
    private userProfile: UserProfileService,
    private weightHistory: WeightHistoryService,
    private imcState: ImcStateService
  ) {}

  async ngOnInit(): Promise<void> {
    await this.userProfile.init();
    await this.weightHistory.init();
    await this.imcState.init();
    this.darkMode = this.userProfile.getConfigAppValue().darkmode;
    this.sub = this.userProfile.getConfigApp().subscribe(
      config => { this.darkMode = config.darkmode; }
    );
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}