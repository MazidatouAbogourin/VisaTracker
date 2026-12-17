import { Component } from '@angular/core';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { Topbar } from '../../../shared/components/topbar/topbar';
import { WelcomeBanner } from '../components/welcome-banner/welcome-banner';
import { DashboardStats } from '../components/dashboard-stats/dashboard-stats';
import { ApplicationTrend } from '../components/application-trend/application-trend';
import { WeeklyActivity } from '../components/weekly-activity/weekly-activity';
import { RecentApplications } from '../components/recent-applications/recent-applications';
import { UpcomingTasks } from '../components/upcoming-tasks/upcoming-tasks';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar, Topbar, WelcomeBanner, DashboardStats, ApplicationTrend , WeeklyActivity, RecentApplications,
    UpcomingTasks
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {}
