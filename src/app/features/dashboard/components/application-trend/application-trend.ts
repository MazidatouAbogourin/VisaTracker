import { Component } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-application-trend',
  imports: [BaseChartDirective],
  templateUrl: './application-trend.html',
  styleUrl: './application-trend.scss',
})
export class ApplicationTrend {
  lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Applications',
        data: [5, 12, 8, 18, 14, 22],
        borderColor: '#3478f6',
        tension: 0.4,
        pointRadius: 4,
        borderWidth: 2,
      },
      {
        label: 'Interviews',
        data: [1, 3, 2, 6, 4, 9],
        borderColor: '#10b981',
        tension: 0.4,
        pointRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  

  lineChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'bottom' as const,
       labels: {
      boxWidth: 10,
      boxHeight: 10,
      usePointStyle: true,
      pointStyle: 'rect'
    }
    },
    tooltip: {
      enabled: true
    }
  },
  scales: {
    x: {
      grid: {
        display: true,
         color: '#e5e7eb',
        borderDash: [4, 4]
      }
    },
    y: {
      beginAtZero: true,
      grid: {
         color: '#e5e7eb',
        borderDash: [4, 4]
      }
    }
  }
};
}
