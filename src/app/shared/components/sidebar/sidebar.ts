import { Component } from '@angular/core';
import { LucideBriefcaseBusiness, LucideChartNoAxesCombined, LucideClock, LucideFileText, LucideLayoutDashboard, LucideLogOut, LucideMessageSquare, LucideSettings, LucideUsers } from '@lucide/angular';

@Component({
  selector: 'app-sidebar',
  imports: [LucideLayoutDashboard,
    LucideBriefcaseBusiness,
    LucideClock,
    LucideFileText,
    LucideUsers,
    LucideMessageSquare,
    LucideChartNoAxesCombined,
    LucideSettings,
    LucideLogOut],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {}
