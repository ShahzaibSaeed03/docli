import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export type ClientMode = 'add' | 'edit' | 'view';

@Component({
  selector: 'app-client-model',
  imports: [CommonModule,FormsModule],
  templateUrl: './client-model.html',
  styleUrl: './client-model.css',
})
export class ClientModel {
  @Input() open = false;
  @Input() mode: ClientMode = 'add';
  @Input() data: any = {};

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<any>();

  get isReadonly() {
    return this.mode === 'view';
  }

  onSubmit() {
    if (this.mode !== 'view') {
      this.submit.emit(this.data);
    }
  }
}
