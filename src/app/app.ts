import { Component, signal } from '@angular/core';
import {Header} from './components/header/header';
import {OurServices} from './components/our-services/our-services';
import {Footer} from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, OurServices, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('postpoint');
}
