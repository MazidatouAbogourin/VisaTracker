import { Component, output, signal } from '@angular/core';
import { LucideArrowRight } from '@lucide/angular';

@Component({
  selector: 'app-welcome-banner',
  imports: [LucideArrowRight],
  templateUrl: './welcome-banner.html',
  styleUrl: './welcome-banner.scss',
})
export class WelcomeBanner {
  isOpen = output<boolean>();
  opened = signal<boolean>(false);
  onClick(){
    this.opened.update(curr=>!curr)
    this.isOpen.emit(this.opened());
  }
}
