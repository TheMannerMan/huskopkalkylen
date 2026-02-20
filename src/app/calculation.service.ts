import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class CalculationService {
    resultsData?: {
        kontantinsats: number;
        pantbrev: number;
        lagfartskostnad: number;
        summa: number;
    };

    calculate(housePrice: number, downPayment: number, taxValue: number, mortgageDeed: number) {
        const pantbrev = Math.max(0, (housePrice - downPayment - mortgageDeed) * 0.02 + 375);
        const lagfartskostnad = Math.max(0, housePrice * 0.015 + 825, taxValue * 0.015 + 825);

        this.resultsData = {
            kontantinsats: downPayment,
            pantbrev,
            lagfartskostnad,
            summa: downPayment + pantbrev + lagfartskostnad
        };
    }

}