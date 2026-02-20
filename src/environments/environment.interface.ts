export interface Environment {
  production: boolean;
  picsumBaseUrl: string;
  picsumWidth: number;
  picsumHeight: number;
  placeholderPostsUrl: string;
  loadingPhrases: string[];
  redirectDelayMs: number;
}
