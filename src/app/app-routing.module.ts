import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { InitialRedirectComponent } from './initial-redirect/initial-redirect.component';
import { tabsGuard } from './guards/tabs.guard';

const routes: Routes = [
  { path: '', component: InitialRedirectComponent },
  { path: 'setup', loadChildren: () => import('./setup/setup.module').then(m => m.SetupPageModule) },
  { path: 'tabs', loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule), canActivate: [ tabsGuard ] },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
