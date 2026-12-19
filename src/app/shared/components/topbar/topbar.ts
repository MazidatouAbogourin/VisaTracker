import { Component, signal } from '@angular/core';
import { LucideBell, LucideMoon, LucideSearch, LucideSun } from '@lucide/angular';

@Component({
  selector: 'app-topbar',
  imports: [LucideSearch,
 
  LucideBell,
 ],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class Topbar {
 dark = signal(false);
 
}
