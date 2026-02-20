import type { Environment } from './environment.interface';

export const environment: Environment = {
  production: false,
  picsumBaseUrl: 'https://picsum.photos',
  picsumWidth: 320,
  picsumHeight: 320,
  placeholderPostsUrl: 'https://jsonplaceholder.typicode.com/posts',
  loadingPhrases: [
    'Cargando...',
    'Preparando tu plan...',
    'Calentando motores...',
    'Un momento, que vamos contigo...',
    'Casi listo...'
  ],
  redirectDelayMs: 2000
};
