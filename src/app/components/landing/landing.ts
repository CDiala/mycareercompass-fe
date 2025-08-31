import { Component } from '@angular/core';
import { Services } from '../services/services';
import { Pricing } from '../pricing/pricing';
import { Reviews } from '../reviews/reviews';
import { Contact } from '../contact/contact';
import { Hero } from '../hero/hero';

@Component({
  selector: 'app-landing',
  imports: [Hero, Services, Pricing, Reviews, Contact],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {}
