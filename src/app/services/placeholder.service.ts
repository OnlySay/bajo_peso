import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PlaceholderPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class PlaceholderService {

  constructor(private http: HttpClient) {}

  getRandomPost(): Observable<PlaceholderPost | null> {
    const url = environment.placeholderPostsUrl;
    if (!url) return of(null);
    return this.http.get<PlaceholderPost[]>(url).pipe(
      map((posts) => {
        if (!posts?.length) return null;
        const i = Math.floor(Math.random() * posts.length);
        return posts[i];
      }),
      catchError(() => of(null))
    );
  }
}
