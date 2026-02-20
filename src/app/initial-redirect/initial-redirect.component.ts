import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { UserProfileService } from '../services/user-profile.service';
import { PicsumService } from '../services/picsum.service';
import { PlaceholderService } from '../services/placeholder.service';

@Component({
  selector: 'app-initial-redirect',
  template: `
    <div class="redirect">
      @if (imageUrl) {
        <div class="image-box">
          <img [src]="imageUrl" alt="Cargando" class="placeholder-img" />
        </div>
      }
      @if (post) {
        <div class="post-box">
          <p class="post-title">{{ post.title }}</p>
          <p class="post-body">{{ post.body }}</p>
        </div>
      }
      <ion-spinner name="crescent"></ion-spinner>
      <p class="loading-text">{{ loadingText }}</p>
    </div>
  `,
  styles: [`
    .redirect {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      gap: 1.25rem;
      padding: 1rem;
    }
    .image-box {
      max-width: 320px;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .placeholder-img {
      width: 100%;
      height: auto;
      display: block;
    }
    .post-box {
      margin: 0;
      max-width: 320px;
      text-align: center;
    }
    .post-title {
      margin: 0 0 0.5rem 0;
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--ion-text-color);
      line-height: 1.3;
    }
    .post-body {
      margin: 0;
      font-size: 0.85rem;
      color: var(--ion-color-medium);
      line-height: 1.4;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .loading-text {
      margin: 0;
      color: var(--ion-color-medium);
      font-size: 1rem;
    }
  `],
  standalone: false,
})
export class InitialRedirectComponent implements OnInit {

  imageUrl: string | null = null;
  post: { title: string; body: string } | null = null;
  loadingText = 'Cargando...';

  constructor(
    private userProfile: UserProfileService,
    private picsumService: PicsumService,
    private placeholderService: PlaceholderService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    this.pickRandomPhrase();
    this.imageUrl = this.picsumService.getRandomImageUrl();
    this.placeholderService.getRandomPost().subscribe((p) => {
      if (p) this.post = { title: p.title, body: p.body };
    });

    await this.userProfile.init();
    const completed = await this.userProfile.getFirstSetupFromStorage();
    const target = completed ? '/tabs' : '/setup';
    const delayMs = environment.redirectDelayMs ?? 2000;
    setTimeout(() => {
      this.router.navigateByUrl(target, { replaceUrl: true });
    }, delayMs);
  }

  private pickRandomPhrase(): void {
    const phrases = environment.loadingPhrases ?? ['Cargando...'];
    const i = Math.floor(Math.random() * phrases.length);
    this.loadingText = phrases[i];
  }
}
