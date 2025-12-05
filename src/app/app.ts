import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Vacanciesboardcomponent } from './vacanciesboardcomponent/vacanciesboardcomponent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    Vacanciesboardcomponent
  ],
  template: `<app-vacanciesboardcomponent />`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyectodemo');
}
