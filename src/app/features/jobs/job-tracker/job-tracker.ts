import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideCalendar, LucideListFilter, LucideMapPin, LucidePlus } from '@lucide/angular';
interface JobApplication {
  company: string;
  position: string;
  location: string;
  date: string;
  salary: string;
  description: string;
  priority: string;
  sponsorship: boolean;
}

interface JobColumn {
  title: string;
  color: string;
  applications: JobApplication[];
}
@Component({
  selector: 'app-job-tracker',
  imports: [CommonModule, LucidePlus, LucideListFilter, LucideMapPin, LucideCalendar, FormsModule],
  templateUrl: './job-tracker.html',
  styleUrl: './job-tracker.scss',
})
export class JobTracker {
  columns = [
    {
      title: 'Saved',
      color: 'saved',
      applications: [
        {
          company: 'Apple',
          position: 'iOS Developer',
          location: 'Cupertino, CA',
          date: 'May 5, 2026',
          salary: '',
          description: 'Need to research more about the team',
          priority: 'low',
          sponsorship: false,
        }
      ]
    },
    {
      title: 'Applied',
      color: 'applied',
      applications: [
        {
          company: 'Meta',
          position: 'Frontend Developer',
          location: 'Menlo Park, CA',
          date: 'May 14, 2026',
          salary: '$140k - $180k',
          description: 'Applied through referral from John Smith',
          priority: 'high',
          sponsorship: true,
        },
        {
          company: 'Microsoft',
          position: 'Software Engineer',
          location: 'Redmond, WA',
          date: 'May 16, 2026',
          salary: '$130k - $170k',
          description: 'Application submitted online',
          priority: 'medium',
          sponsorship: true,
        }
      ]
    },
    {
      title: 'Interview',
      color: 'interview',
      applications: [
        {
          company: 'Google',
          position: 'Software Engineer',
          location: 'Mountain View, CA',
          date: 'May 15, 2026',
          salary: '$150k - $200k',
          description: 'Phone screen scheduled for tomorrow at 2 PM PST',
          priority: 'high',
          sponsorship: true,
        },
        {
          company: 'Amazon',
          position: 'Frontend Engineer',
          location: 'Seattle, WA',
          date: 'May 18, 2026',
          salary: '$140k - $190k',
          description: 'Technical interview scheduled',
          priority: 'medium',
          sponsorship: false,
        }
      ]
    },
    {
      title: 'Offer',
      color: 'offer',
      applications: [
        {
          company: 'Netflix',
          position: 'Senior Engineer',
          location: 'Los Gatos, CA',
          date: 'April 20, 2026',
          salary: '$180k - $220k',
          description: 'Offer received! Deadline May 25',
          priority: 'high',
          sponsorship: true,
        }
      ]
    },
    {
  title: 'Rejected',
  color: 'rejected',
  applications: []
}
  ];
  showAddJobModal = signal<boolean>(false);
  newJob: JobApplication = this.emptyJob();
  selectedStatus = signal<string>('Saved');
  emptyJob(): JobApplication{
     return {
      company: '',
      position: '',
      location: '',
      date: '',
      salary: '',
      description: '',
      priority: 'Medium',
      sponsorship: false
    };

  }
  openAddJobModal(){
    this.newJob = this.emptyJob();
    this.selectedStatus.set('Saved');
    this.showAddJobModal.set(true);

  }
  closeAddJobModal(){
   this.showAddJobModal.set(false);
  }
  saveJob(){
    if(!this.newJob.company.trim() || !!this.newJob.position.trim()){
      return;
    }
    const column= this.columns.find(col=> col.title == this.selectedStatus());
    if (column) {
      column.applications.unshift({
        ...this.newJob
      });
    }

     this.closeAddJobModal();
  }

  onClickView(){
    
  }

}
