import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cta-footer',
  imports: [CommonModule],
  templateUrl: './cta-footer.html',
  styleUrl: './cta-footer.scss',
})
export class CtaFooter {
  productLinks = [
    'Features',
    'Pricing',
    'Roadmap'
  ];

  companyLinks = [
    'About',
    'Blog',
    'Careers'
  ];

  legalLinks = [
    'Privacy',
    'Terms',
    'Security'
  ];
}
