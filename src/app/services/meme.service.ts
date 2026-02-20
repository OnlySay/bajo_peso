import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../environments/environment';

export interface RandomMemeResponse {
  description: string;
  url: string;
  type: string;
  width: number;
  height: number;
  ratio: number;
}

@Injectable({
  providedIn: 'root'
})
export class MemeService {

  private readonly baseUrl = 'https://api.apileague.com/retrieve-random-meme';

  constructor(private http: HttpClient) {}

  getRandomMeme(keywords?: string): Observable<RandomMemeResponse | null> {
    const apiKey = (environment as { apiLeagueKey?: string }).apiLeagueKey;
    if (!apiKey) {
      return of(null);
    }
    const params: Record<string, string> = {};
    if (keywords?.trim()) {
      params['keywords'] = keywords.trim();
    }
    return this.http
      .get<RandomMemeResponse>(this.baseUrl, {
        params,
        headers: { 'x-api-key': apiKey }
      })
      .pipe(
        catchError(() => of(null))
      );
  }
}
