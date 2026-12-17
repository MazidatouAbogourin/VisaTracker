import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { StatCard } from '../stat-card/stat-card';
import { LucideAward, LucideBell, LucideBriefcaseBusiness, LucideClock, LucideMessageSquare } from '@lucide/angular';

@Component({
  selector: 'app-dashboard-stats',
  imports: [CommonModule,StatCard, LucideBriefcaseBusiness,
      LucideMessageSquare,
      LucideAward, LucideClock, LucideBell,],
  templateUrl: './dashboard-stats.html',
  styleUrl: './dashboard-stats.scss',
})
export class DashboardStats {
   stats  = [
    {
      title: 'Total Applications',
      value: 47,
      trend: '+12%',
      color: 'applications',
      icon: 'briefcase-business',

    },
    {
      title: 'Interviews',
      value: 12,
      trend: '+8%',
      color: 'interviews',
      icon: 'message-square'
    },
    {
      title: 'Offers',
      value: 3,
      trend: '+2',
      color: 'offers',
      icon: 'award'
    },
    {
      title: 'OPT Days Remaining',
      value: 245,
      trend: '8 months',
      color: 'opt',
      icon: 'lucideBell'
    }

   
  ];
}
