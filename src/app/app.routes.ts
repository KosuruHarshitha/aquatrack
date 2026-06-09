import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home.component').then((c) => c.HomeComponent),
  },
  {
    path: 'fields',
    loadComponent: () =>
      import('./components/fields/fields.component').then(
        (c) => c.FieldsComponent,
      ),
  },
  {
    path: 'expenses',
    loadComponent: () =>
      import('./components/expenses/expenses.component').then(
        (c) => c.ExpensesComponent,
      ),
  },
  {
    path: 'inventory',
    loadComponent: () =>
      import('./components/inventory/inventory.component').then(
        (c) => c.InventoryComponent,
      ),
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./components/reports/reports.component').then(
        (c) => c.ReportsComponent,
      ),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
