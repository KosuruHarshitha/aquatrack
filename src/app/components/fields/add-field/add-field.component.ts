import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { AquaField } from '../../../core/models/aquafield-model';
@Component({
  selector: 'app-add-field',
  imports: [FormsModule, MatIcon],
  templateUrl: './add-field.component.html',
  styleUrl: './add-field.component.scss',
})
export class AddFieldComponent {
  @Output() closeFormEvent = new EventEmitter<void>();
  @Output() saveFieldEvent = new EventEmitter<AquaField>();

  field: AquaField = {
    id: 0,
    name: '',
    type: 'Shrimp',
    size: null,
    seed: '',
    stockingDate: '',
  };

  close() {
    this.closeFormEvent.emit();
  }

  save() {
    const newField: AquaField = {
      ...this.field,
      id: Date.now(),
    };

    this.saveFieldEvent.emit(newField);
  }
}
