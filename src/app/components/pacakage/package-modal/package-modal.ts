import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export type PackageMode = 'add' | 'edit' | 'view';


@Component({
  selector: 'app-package-modal',
  imports: [CommonModule,FormsModule],
  templateUrl: './package-modal.html',
  styleUrl: './package-modal.css',
})
export class PackageModal {
  @Input() open = false;
  @Input() mode: PackageMode = 'add';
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
