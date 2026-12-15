import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/login-page/login-page';
import { HomePage } from './features/auth/home-page/home-page';
import { SignupPage } from './features/auth/signup-page/signup-page';
import { Dashboard } from './features/dashboard/dashboard/dashboard';

export const routes: Routes = [
    {path: '', component: HomePage},
    {path: 'login', component: LoginPage},
    {path: 'signup', component: SignupPage},
    {path: 'welcome', component: Dashboard}
];
