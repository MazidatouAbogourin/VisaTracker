import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/login-page/login-page';
import { HomePage } from './features/auth/home-page/home-page';

export const routes: Routes = [
    {path: '', component: HomePage}
];
