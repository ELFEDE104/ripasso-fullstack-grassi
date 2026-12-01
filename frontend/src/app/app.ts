import { Component, signal } from '@angular/core';
import { ListaProdotti } from './pages/lista-prodotti/lista-prodotti';

@Component({
  imports: [ListaProdotti],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}