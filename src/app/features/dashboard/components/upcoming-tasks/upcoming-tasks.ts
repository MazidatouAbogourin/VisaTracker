import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LucideCalendar1, LucideCircleArrowDown, LucideCircleHelp } from '@lucide/angular';

@Component({
  selector: 'app-upcoming-tasks',
  imports: [CommonModule, LucideCalendar1, LucideCircleArrowDown ],
  templateUrl: './upcoming-tasks.html',
  styleUrl: './upcoming-tasks.scss',
})
export class UpcomingTasks {
  tasks = [
    {
      id: 1,
      title: 'Prepare for technical interview',
      dueDate: 'Today',
      priority: 'High',
      completed: false
    },
    {
      id: 2,
      title: 'Update resume',
      dueDate: 'Tomorrow',
      priority: 'Medium',
      completed: false
    },
    {
      id: 3,
      title: 'Review Angular concepts',
      dueDate: 'Friday',
      priority: 'Low',
      completed: false
    },
    {
      id: 4,
      title: 'Apply to new internships',
      dueDate: 'Dec 20',
      priority: 'Medium',
      completed: true
    }
  ];

}
