import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cookies',
  imports: [],
  templateUrl: './cookies.html',
  styleUrl: './cookies.css',
})
export class Cookies implements OnInit {
  showBanner = true;

  ngOnInit() {
    if (localStorage.getItem('cookiesAccepted') || localStorage.getItem('cookiesDeclined')) {
      this.showBanner = false;
    }
  }

  acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    this.showBanner = false;
  }

  declineCookies() {
    localStorage.setItem('cookiesDeclined', 'true');
    this.showBanner = false;
  }
}
