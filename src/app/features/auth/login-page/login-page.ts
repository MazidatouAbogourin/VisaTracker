import { Component } from '@angular/core';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { CtaFooter } from '../../../shared/components/cta-footer/cta-footer';

@Component({
  selector: 'app-login-page',
  imports: [Navbar, CtaFooter],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  
}
