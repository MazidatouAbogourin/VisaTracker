import { Component, inject } from '@angular/core';
import { Contact } from '../../../shared/interfaces/contact';
import { LucideBellRing, LucideCalendar, LucideClock, LucideMail, LucidePhone, } from '@lucide/angular';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-networking-crm',
  imports: [LucideMail, CommonModule, LucidePhone, LucideCalendar, LucideBellRing, ReactiveFormsModule],
  templateUrl: './networking-crm.html',
  styleUrl: './networking-crm.scss',
})
export class NetworkingCrm {
  private fb : FormBuilder = inject(FormBuilder);
  showAddContactModal : boolean = false;
  contactForm : FormGroup = this.fb.group({
    name: ['', Validators.required],
      role: ['', Validators.required],
      company: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      status: ['Connected', Validators.required],
      tags: [''],
      notes: ['']

  })
  contacts: Contact[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Senior Recruiter',
      company: 'Google',
      email: 'sarah.j@google.com',
      phone: '+1 (555) 123-4567',
      status: 'Active',
      lastContact: 'May 15, 2026',
      followUp: 'May 20, 2026',
      notes: 'Met at tech conference. Very interested in my background. Follow up about SWE role.',
      tags: ['Recruiter', 'Hot Lead', 'Conference']
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Engineering Manager',
      company: 'Meta',
      email: 'mchen@meta.com',
      status: 'Active',
      lastContact: 'May 10, 2026',
      followUp: 'May 25, 2026',
      notes: 'Referred by John Doe. Discussed frontend opportunities. Send portfolio.',
      tags: ['Referral', 'Manager', 'Frontend']
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Tech Lead',
      company: 'Amazon',
      email: 'erodriguez@amazon.com',
      status: 'Follow-up',
      lastContact: 'May 5, 2026',
      notes: 'LinkedIn connection. Interested in my ML projects.',
      tags: ['LinkedIn', 'ML']
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Principal Engineer',
      company: 'Microsoft',
      email: 'david.kim@microsoft.com',
      status: 'Inactive',
      lastContact: 'April 28, 2026',
      notes: 'Former colleague. Discussed potential opportunities.',
      tags: ['Former Colleague', 'Manager']
    }
  ];
  openAddContactModal() {
    this.showAddContactModal = true;
  }
  closeAddContactModal() {
    this.showAddContactModal = false;
    this.contactForm.reset({
      name: '',
      role: '',
      company: '',
      email: '',
      phone: '',
      status: 'Connected',
      tags: '',
      notes: ''
    });
  }
  addContact(){
     if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    const formValue = this.contactForm.value;
    const contact = {
      id: Date.now(),
      ...formValue,
      tags: formValue.tags
        .split(',')
        .map((tag: string) => tag.trim())
        .filter((tag: string) => tag !== ''),
      lastContact: 'Today',
      followUp: ''
    };
    this.contacts.unshift(contact);
    this.closeAddContactModal();

  }
}
