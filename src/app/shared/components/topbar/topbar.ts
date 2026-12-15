import { Component, signal } from '@angular/core';
import { LucideBell, LucideMoon, LucideSearch, LucideSun } from '@lucide/angular';

@Component({
  selector: 'app-topbar',
  imports: [LucideSearch,
  LucideMoon,
  LucideBell,
  LucideSun],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class Topbar {
  dark  = signal<boolean>(true);
  onClick(){
    this.dark.update(curr=>!curr);
  }
}
