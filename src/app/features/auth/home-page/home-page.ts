import { Component } from '@angular/core';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { Hero } from '../../../shared/components/hero/hero';
import { Featurs } from '../../../shared/components/featurs/featurs';
import { CtaFooter } from '../../../shared/components/cta-footer/cta-footer';

@Component({
  selector: 'app-home-page',
  imports: [Navbar, Hero, Featurs, CtaFooter],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {}
