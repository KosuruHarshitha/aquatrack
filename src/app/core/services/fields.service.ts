import { Injectable, signal } from '@angular/core';

import { AquaField } from '../models/aquafield-model';

@Injectable({
  providedIn: 'root',
})
export class FieldsService {
  private readonly fieldsSignal = signal<AquaField[]>([]);

  readonly fields = this.fieldsSignal.asReadonly();

  addField(field: AquaField) {
    this.fieldsSignal.update((fields) => [...fields, field]);
  }

  estimateExpense(field: AquaField) {
    const base = field.type === 'Shrimp' ? 65000 : 45000;
    const size = field.size ?? 1;

    return Math.round(base * size);
  }

  estimateSeedCount(field: AquaField) {
    const size = field.size ?? 1;

    return Math.round(size * 500000);
  }

  totalExpenses() {
    return this.fieldsSignal().reduce(
      (total, field) => total + this.estimateExpense(field),
      0,
    );
  }
}
