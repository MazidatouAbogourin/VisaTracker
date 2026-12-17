import { Component } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-weekly-activity',
  imports: [BaseChartDirective],
  templateUrl: './weekly-activity.html',
  styleUrl: './weekly-activity.scss',
})
export class WeeklyActivity {
  barChartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Activity',
      data: [3, 5, 2, 7, 4, 1, 0],
      backgroundColor: '#675ee9',
      borderRadius: 8
    }
  ]
};
barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      enabled: true
    }
  },

  scales: {
    x: {
      grid: {
        display: false
      }
    },
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 2
      },
      grid: {
        color: '#e5e7eb'
      }
    }
  }
};
}
