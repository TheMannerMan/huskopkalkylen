import { Component, signal, effect, computed, untracked, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CalculationService } from '../calculation.service';

@Component({
  selector: 'app-calculation-form',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, FormsModule, DecimalPipe],
  templateUrl: './calculation-form.html',
  styleUrl: './calculation-form.css',
})
export class CalculationForm {
  private calculationService = inject(CalculationService);

  housePrice = signal('0');
  downPayment = signal('0');
  taxValue = signal('0');
  mortgageDeed = signal('0');
  minDownPaymentPercentage = 15;

  // Beräkna minimuminsats (15% av huspriv)
  minimumDownPayment = computed(() => {
    const price = parseFloat(this.housePrice()) || 0;
    return Math.round(price * (this.minDownPaymentPercentage / 100));
  });

  constructor() {
    // Reagerar BARA på housePrice-ändringar, sätter downPayment automatiskt
    effect(() => {
      const minimum = this.minimumDownPayment(); // lyssnar på housePrice via computed
      const currentPayment = parseFloat(untracked(() => this.downPayment())) || 0;

      if (minimum > 0 && (currentPayment === 0 || currentPayment < minimum)) {
        this.downPayment.set(minimum.toString());
      }
    });

    // Automatisk uppdatering av resultat när någon input ändras
    effect(() => {
      const housePrice = parseFloat(this.housePrice()) || 0;
      const downPayment = parseFloat(this.downPayment()) || 0;
      const taxValue = parseFloat(this.taxValue()) || 0;
      const mortgageDeed = parseFloat(this.mortgageDeed()) || 0;

      this.calculationService.calculate(housePrice, downPayment, taxValue, mortgageDeed);
    });
  }

  // Validera kontantinsats när användaren lämnar fältet
  validateDownPayment() {
    const currentPayment = parseFloat(this.downPayment()) || 0;
    const minimum = this.minimumDownPayment();

    if (currentPayment < minimum) {
      this.downPayment.set(minimum.toString());
    }
  }
}
