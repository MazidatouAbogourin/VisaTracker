import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import {   LucideAward, LucideBriefcaseBusiness, LucideClock, LucideMessageSquare, LucideBell, lucideIconTemplate } from '@lucide/angular';

@Component({
  selector: 'app-stat-card',
  imports: [LucideBriefcaseBusiness,
    LucideMessageSquare,
    LucideAward, LucideClock, LucideBell,  CommonModule],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.scss',
})
export class StatCard {
 title = input.required<string>();
 value = input.required<number>();
 trend = input<string>('');
  icon = input<string>('');
  color = input<string>('');
  duration = input<string>('');


}
