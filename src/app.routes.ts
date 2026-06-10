import { Routes } from '@angular/router';
import { authGuard } from './app/auth.guard';
import { AppLayout } from './app/layout/component/app.layout';
import { answerSheet } from './app/pages/common/AnswerSheet/answerSheet';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Documentation } from './app/pages/documentation/documentation';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';

export const appRoutes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'uikit', loadChildren: () => import('./app/pages/uikit/uikit.routes') },
      { path: 'documentation', component: Documentation },
      { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') },
      { path: 'Common', loadChildren: () => import('./app/pages/common/common.routes') },
    ], canActivate: [authGuard]
  },
  { path: 'landing', component: Landing, canActivate: [authGuard] },
  { path: 'notfound', component: Notfound },
  { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
  { path: 'Common', loadChildren: () => import('./app/pages/common/common.routes') },
  { path: "AnswerSheet", component: answerSheet },

  { path: '**', redirectTo: '/notfound' }
];
