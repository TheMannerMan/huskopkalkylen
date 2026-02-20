import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { CalculationForm } from './calculation-form/calculation-form';
import { CalculationResult } from './calculation-result/calculation-result';

@Component({
  selector: 'app-root',
  imports: [Header, CalculationForm, CalculationResult],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('huskopkalkylen');
}