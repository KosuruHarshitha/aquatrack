import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { AquaField } from '../../core/models/aquafield-model';
import { AddFieldComponent } from './add-field/add-field.component';
@Component({
  selector: 'app-fields',
  imports: [MatIcon, AddFieldComponent],
  templateUrl: './fields.component.html',
  styleUrl: './fields.component.scss',
})
export class FieldsComponent {
  showAddFieldForm = false;

  fields: AquaField[] = [];

  openAddFieldForm() {
    this.showAddFieldForm = true;
  }

  closeAddFieldForm() {
    this.showAddFieldForm = false;
  }

  saveField(field: AquaField) {
    this.fields.push(field);
    this.showAddFieldForm = false;
  }
}
