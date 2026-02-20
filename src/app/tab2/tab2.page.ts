import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserProfileService, UserProfile } from '../services/user-profile.service';
import { WeightHistoryService } from '../services/weight-history.service';
import { ImcStateService } from '../services/imc-state.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {

  currentProfile: UserProfile | null = null;
  confirmText = '';
  isDeleteModalOpen = false;

  constructor(
    private userProfile: UserProfileService,
    private weightHistory: WeightHistoryService,
    private imcState: ImcStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.refreshProfile();
  }

  ionViewWillEnter(): void {
    this.refreshProfile();
  }

  private refreshProfile(): void {
    this.currentProfile = this.userProfile.getProfileValue();
  }

  openDeleteModal(): void {
    this.confirmText = '';
    this.isDeleteModalOpen = true;
  }

  closeDeleteModal(): void {
    this.isDeleteModalOpen = false;
    this.confirmText = '';
  }

  get canConfirmDelete(): boolean {
    return this.confirmText?.toLowerCase().trim() === 'confirm';
  }

  async confirmDelete(): Promise<void> {
    if (!this.canConfirmDelete) return;
    await this.userProfile.clearAllData();
    await this.weightHistory.clear();
    this.imcState.clear();
    this.closeDeleteModal();
    this.router.navigate(['/setup'], { replaceUrl: true });
  }
}
