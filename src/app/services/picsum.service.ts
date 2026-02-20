import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PicsumService {

  getRandomImageUrl(): string {
    const base = environment.picsumBaseUrl;
    const w = environment.picsumWidth;
    const h = environment.picsumHeight;
    const random = Date.now();
    return `${base}/${w}/${h}?random=${random}`;
  }
}
