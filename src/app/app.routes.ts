import { Routes } from '@angular/router';
import { WorkoutTracker } from './features/pages/workout-tracker/workout-tracker';
import { Login } from './features/auth/components/login/login';
import { SignUp } from './features/auth/components/sign-up/sign-up';
import { Account } from './features/pages/account/account';
import { ProgramList } from './features/pages/program-list/program-list';
import { DefaultPage } from './features/pages/default-page/default-page';
import { authGuard } from './core/guards/auth-guard';
import { WorkoutList } from './features/pages/workout-list/workout-list';
import { EditProgram } from './features/pages/edit-program/edit-program';
import { EditDay } from './features/pages/edit-day/edit-day';
import { Connections } from './features/pages/connections/connections';
import { Feed } from './features/pages/feed/feed';

export const routes: Routes = [
  // Public Routes
  { path: 'login', component: Login },
  { path: 'signup', component: SignUp },

  // Authenticated Routes
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: 'account', component: Account },
      { path: 'connections', component: Connections},
      { path: 'feed', component: Feed},
      { path: 'workouts', component: WorkoutList },
      { path: 'tracker/:workoutId', component: WorkoutTracker },
      { path: 'programs', component: ProgramList },
      { path: 'edit-program/:programId', component: EditProgram },
      { path: 'edit-program/:programId/:dayId', component: EditDay},
      { path: 'pageNotFound', component: DefaultPage },
      { path: '**', redirectTo: 'pageNotFound', pathMatch: 'full'}
    ]
  },

  // Default Routes
  { path: '**', redirectTo: 'login', pathMatch: 'full' }
];
