import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
import { Landing } from './components/landing/landing';
import { Cookies } from './shared/cookies/cookies';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Landing, Cookies],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = 'MyCareerCompass';
}
