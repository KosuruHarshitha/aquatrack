import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout.component').then(
        (c) => c.AuthLayoutComponent,
      ),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./auth/login/login.component').then((c) => c.LoginComponent),
      },
    ],
  },

  {
    path: '',
    loadComponent: () =>
      import('./layouts/app-layout/app-layout.component').then(
        (c) => c.AppLayoutComponent,
      ),
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./components/home/home.component').then(
            (c) => c.HomeComponent,
          ),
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
    ],
  },

  {
    path: '',
    loadComponent: () =>
      import('./layouts/form-layout/form-layout.component').then(
        (c) => c.FormLayoutComponent,
      ),
    children: [
      {
        path: 'fields/add',
        loadComponent: () =>
          import('./components/fields/add-field/add-field.component').then(
            (c) => c.AddFieldComponent,
          ),
      },
    ],
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];
