import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserProfileService } from '../services/user-profile.service';
import { AppRoutes } from '../app-routes';

export const tabsGuard: CanActivateFn = async () => {
  const userProfile = inject(UserProfileService);
  const router = inject(Router);
  const completed = await userProfile.getFirstSetupFromStorage();
  if (!completed) return router.createUrlTree(['']);
  await userProfile.init();
  return true;
};
