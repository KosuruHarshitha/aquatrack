import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

import { AuthService } from '../../core/services/auth.service';
import { FieldsService } from '../../core/services/fields.service';
import { AquaField } from '../../core/models/aquafield-model';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIcon],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly authService = inject(AuthService);
  readonly fieldsService = inject(FieldsService);

  readonly userName = computed(() => this.authService.currentUserName());
  readonly fields = computed<AquaField[]>(() => this.fieldsService.fields());
  readonly hasData = computed(() => this.fields().length > 0);
  readonly totalExpenses = computed(() => this.fieldsService.totalExpenses());
  readonly activeCrops = computed(() => this.fields().length);
  readonly pendingTasks = computed(() => Math.ceil(this.fields().length / 2));

  formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  formatNumber(amount: number) {
    return new Intl.NumberFormat('en-IN').format(amount);
  }

  estimateSeedCount(index: number) {
    const field = this.fields()[index];

    return field ? this.fieldsService.estimateSeedCount(field) : 0;
  }

  estimateExpense(index: number) {
    const field = this.fields()[index];

    return field ? this.fieldsService.estimateExpense(field) : 0;
  }

  cropCode(index: number) {
    return `S${String(index + 1).padStart(3, '0')}`;
  }

  fieldTitle(field: AquaField, index: number) {
    return field.name || `Aqua Field ${index + 1}`;
  }
}
