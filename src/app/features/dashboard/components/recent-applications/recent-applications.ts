import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-recent-applications',
  imports: [CommonModule],
  templateUrl: './recent-applications.html',
  styleUrl: './recent-applications.scss',
})
export class RecentApplications {
  applications = [
  {
    company: 'Google',
    role: 'Software Engineer Intern',
    status: 'Interview',
    date: 'Dec 12, 2026'
  },
  {
    company: 'Eventnoire',
    role: 'Full Stack Engineer',
    status: 'Applied',
    date: 'Dec 10, 2026'
  },
  {
    company: 'Rubrik',
    role: 'Software Engineer Intern',
    status: 'Rejected',
    date: 'Dec 08, 2026'
  }
];
}
