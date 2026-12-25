import { Component } from '@angular/core';
import { LucideAlertCircle, LucideAlertTriangle, LucideCalendar, LucideList } from '@lucide/angular';

@Component({
  selector: 'app-opt-status-page',
  imports: [LucideAlertTriangle, LucideAlertCircle, LucideCalendar, LucideList],
  templateUrl: './opt-status-page.html',
  styleUrl: './opt-status-page.scss',
})
export class OptStatusPage {
   // OPT Progress
  progress = 88;

  // Unemployment Tracker
  unemploymentDaysUsed = 35;
  unemploymentLimit = 90;

  get unemploymentDaysRemaining(): number {
    return Math.max(
      0,
      this.unemploymentLimit - this.unemploymentDaysUsed
    );
  }

  get unemploymentPercentage(): number {
    return Math.min(
      100,
      (this.unemploymentDaysUsed / this.unemploymentLimit) * 100
    );
  }


  // Dashboard Statistics
  stats = [
    {
      icon: '◷',
      color: 'blue',
      value: 43,
      title: 'Days Remaining',
      status: 'Active'
    },
    {
      icon: '↗',
      color: 'purple',
      value: 55,
      title: 'Unemployment Days Left'
    },
    {
      icon: '▦',
      color: 'green',
      value: 12,
      title: 'Days Until STEM Filing'
    },
    {
      icon: '▤',
      color: 'yellow',
      value: 3,
      title: 'Pending Documents'
    }
  ];


  // Timeline Milestones
  milestones = [
    {
      icon: '✓',
      status: 'completed',
      title: 'Graduation Date',
      description: 'Completed your degree program',
      date: 'May 15, 2025'
    },
    {
      icon: '✓',
      status: 'completed',
      title: 'OPT Start Date',
      description: 'Begin your Optional Practical Training',
      date: 'July 1, 2025'
    },
    {
      icon: '◷',
      status: 'current',
      title: 'Today',
      description: 'Currently in OPT period',
      date: 'May 18, 2026',
      current: true
    },
    {
      icon: '⚠',
      status: 'upcoming',
      title: 'OPT End Date',
      description: 'End of initial 12-month OPT period',
      date: 'June 30, 2026'
    },
    {
      icon: '▦',
      status: 'future',
      title: 'STEM OPT Extension End',
      description: 'End of 24-month STEM extension',
      date: 'June 30, 2029'
    }
  ];


  // Important Deadlines
  deadlines = [
    {
      title: 'File STEM OPT Extension',
      description: 'Submit your STEM OPT extension application',
      date: 'May 30, 2026',
      daysLeft: 12,
      level: 'danger'
    },
    {
      title: 'Update SEVIS Information',
      description: 'Update employment details in SEVIS',
      date: 'May 25, 2026',
      daysLeft: 7,
      level: 'warning'
    },
    {
      title: 'I-983 Training Plan Review',
      description: 'Review and update training plan with employer',
      date: 'June 1, 2026',
      daysLeft: 14,
      level: 'warning'
    }
  ];


  // Documents
  documents = [
    {
      name: 'EAD Card',
      expiration: 'Expires: June 30, 2026',
      status: 'Valid'
    },
    {
      name: 'I-20 Form',
      expiration: 'Expires: June 30, 2029',
      status: 'Valid'
    },
    {
      name: 'I-983 Training Plan',
      expiration: 'Pending submission',
      status: 'Pending'
    },
    {
      name: 'Passport',
      expiration: 'Expires: March 15, 2028',
      status: 'Valid'
    }
  ];
}
