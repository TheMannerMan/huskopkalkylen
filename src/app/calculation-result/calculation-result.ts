import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { CalculationService } from '../calculation.service';

@Component({
  selector: 'app-calculation-result',
  imports: [MatCardModule, MatListModule, MatDividerModule, MatIconModule, DecimalPipe],
  templateUrl: './calculation-result.html',
  styleUrl: './calculation-result.css',
})
export class CalculationResult {
  private calculationService = inject(CalculationService);

  get resultsData() {
    return this.calculationService.resultsData;
  }
}
