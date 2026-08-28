import { Component } from '@angular/core';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { Hero } from '../../../shared/components/hero/hero';

@Component({
  selector: 'app-home-page',
  imports: [Navbar, Hero],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {}
