import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/login-page/login-page';
import { HomePage } from './features/auth/home-page/home-page';
import { SignupPage } from './features/auth/signup-page/signup-page';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { JobTracker } from './features/jobs/job-tracker/job-tracker';
import { MainLayout } from './shared/main-layout/main-layout';
import { ResumeAnalyzer } from './features/resume/resume-analyzer/resume-analyzer';
import { NetworkingCrm } from './features/networking/networking-crm/networking-crm';
import { OptStatusPage } from './features/optStatus/opt-status-page/opt-status-page';

export const routes: Routes = [
    {path: '', component: HomePage},
    {path: 'login', component: LoginPage},
    {path: 'signup', component: SignupPage},
    {path:  '', component:MainLayout, 
        children: [
            {path: 'welcome', component: Dashboard},
            {path:'jobTracker', component: JobTracker},
            {path: 'resumeAnalyzer', component: ResumeAnalyzer},
            {path: 'networking', component: NetworkingCrm},
            {path: 'optTimeline', component: OptStatusPage}
        ]
    },
    
];
