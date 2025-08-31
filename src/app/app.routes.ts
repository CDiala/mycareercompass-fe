import { Routes } from '@angular/router';
import { Booking } from './components/booking/booking';
import { Admin } from './components/admin/admin';
import { Landing } from './components/landing/landing';
import { PrivacyPolicy } from './components/privacy-policy/privacy-policy';

export const routes: Routes = [
  // { path: '/', redirectTo: '', pathMatch: 'full' },
  { path: '', component: Landing },
  { path: 'booking', component: Booking },
  { path: 'admin', component: Admin },
  { path: 'privacy-policy', component: PrivacyPolicy },
  { path: '**', redirectTo: '/' },
];
