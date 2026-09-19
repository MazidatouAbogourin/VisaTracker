import { Component } from '@angular/core';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { CtaFooter } from '../../../shared/components/cta-footer/cta-footer';

@Component({
  selector: 'app-signup-page',
  imports: [Navbar, CtaFooter],
  templateUrl: './signup-page.html',
  styleUrl: './signup-page.scss',
})
export class SignupPage {
  
}
