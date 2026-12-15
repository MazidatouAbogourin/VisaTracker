import { Component } from '@angular/core';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { Topbar } from '../../../shared/components/topbar/topbar';
import { WelcomeBanner } from '../components/welcome-banner/welcome-banner';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar, Topbar, WelcomeBanner],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {}
