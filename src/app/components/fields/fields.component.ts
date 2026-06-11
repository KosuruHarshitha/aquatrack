import { Component, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { AquaField } from '../../core/models/aquafield-model';
import { AddFieldComponent } from './add-field/add-field.component';
import { FieldsService } from '../../core/services/fields.service';
@Component({
  selector: 'app-fields',
  imports: [MatIcon, AddFieldComponent],
  templateUrl: './fields.component.html',
  styleUrl: './fields.component.scss',
})
export class FieldsComponent {
  showAddFieldForm = false;

  private readonly fieldsService = inject(FieldsService);

  readonly fields = this.fieldsService.fields;

  openAddFieldForm() {
    this.showAddFieldForm = true;
  }

  closeAddFieldForm() {
    this.showAddFieldForm = false;
  }

  saveField(field: AquaField) {
    this.fieldsService.addField(field);
    this.showAddFieldForm = false;
  }
}
