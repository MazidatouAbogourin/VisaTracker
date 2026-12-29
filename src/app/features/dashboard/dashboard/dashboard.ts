import { Component, signal } from '@angular/core';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { Topbar } from '../../../shared/components/topbar/topbar';
import { WelcomeBanner } from '../components/welcome-banner/welcome-banner';
import { DashboardStats } from '../components/dashboard-stats/dashboard-stats';
import { ApplicationTrend } from '../components/application-trend/application-trend';
import { WeeklyActivity } from '../components/weekly-activity/weekly-activity';
import { RecentApplications } from '../components/recent-applications/recent-applications';
import { UpcomingTasks } from '../components/upcoming-tasks/upcoming-tasks';
import { OptProfileModal } from '../components/opt-profile-modal/opt-profile-modal';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar, Topbar, WelcomeBanner, DashboardStats, ApplicationTrend , WeeklyActivity, RecentApplications,
    UpcomingTasks, OptProfileModal
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  isStart = signal(false);
  onStartApp(event: any){
    this.isStart.set(event);
    console.log(event);

  }
  onClickCloseModal(){
    this.isStart.set(false);
  }
  onSaveProfile(event: any){

    console.log(event)
  }
}
