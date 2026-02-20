import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserProfileService } from '../services/user-profile.service';
import { MemeService } from '../services/meme.service';

@Component({
  selector: 'app-initial-redirect',
  template: `
    <div class="redirect">
      @if (memeUrl) {
        <div class="meme-box">
          <img [src]="memeUrl" [alt]="memeDescription" class="meme-img" />
          @if (memeDescription) {
            <p class="meme-caption">{{ memeDescription }}</p>
          }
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
    .meme-box {
      max-width: 320px;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .meme-img {
      width: 100%;
      height: auto;
      display: block;
    }
    .meme-caption {
      margin: 0;
      padding: 0.5rem 0.75rem;
      font-size: 0.9rem;
      color: var(--ion-color-medium);
      text-align: center;
      background: var(--ion-color-light);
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

  memeUrl: string | null = null;
  memeDescription = '';
  loadingText = 'Cargando...';

  private readonly loadingPhrases = [
    'Cargando...',
    'Preparando tu plan...',
    'Calentando motores...',
    'Un momento, que vamos contigo...',
    'Casi listo...'
  ];

  constructor(
    private userProfile: UserProfileService,
    private memeService: MemeService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    this.pickRandomPhrase();
    this.memeService.getRandomMeme('rocket').subscribe((meme) => {
      if (meme?.url) {
        this.memeUrl = meme.url;
        this.memeDescription = meme.description || '';
      }
    });

    await this.userProfile.init();
    const completed = await this.userProfile.getFirstSetupFromStorage();
    const target = completed ? '/tabs' : '/setup';
    setTimeout(() => {
      this.router.navigateByUrl(target, { replaceUrl: true });
    }, 2000);
  }

  private pickRandomPhrase(): void {
    const i = Math.floor(Math.random() * this.loadingPhrases.length);
    this.loadingText = this.loadingPhrases[i];
  }
}
