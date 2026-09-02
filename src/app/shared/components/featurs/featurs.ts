import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-featurs',
  imports: [CommonModule],
  templateUrl: './featurs.html',
  styleUrl: './featurs.scss',
})
export class Featurs {

  features : any []= [
    {
      title: 'Job Application Tracker',
      description:
        'Organize applications with Kanban boards and track every opportunity from saved to offer.',
      icon: 'briefcase'
    },
    {
      title: 'OPT Timeline Management',
      description:
        'Never miss a deadline with visual timelines and automated reminders for OPT/STEM OPT.',
      icon: 'clock'
    },
    {
      title: 'AI Resume Analyzer',
      description:
        'Get instant feedback on your resume with AI-powered keyword analysis and formatting tips.',
      icon: 'document'
    },
    {
      title: 'Networking CRM',
      description:
        'Build and manage professional relationships while keeping track of your networking activity.',
      icon: 'users'
    },
    {
      title: 'Interview Preparation',
      description:
        'Practice technical and behavioral interviews with personalized preparation tools.',
      icon: 'message'
    },
    {
      title: 'Analytics Dashboard',
      description:
        'Track your job search progress with insights and analytics that help you improve.',
      icon: 'analytics'
    }
  ];
}
