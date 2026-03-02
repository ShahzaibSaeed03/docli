import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-add-vist-popup',
  imports: [CommonModule],
  templateUrl: './add-vist-popup.html',
  styleUrl: './add-vist-popup.css',
})
export class AddVistPopup {
@Output() recordSelected = new EventEmitter<void>();
@Output() manualSelected = new EventEmitter<void>();
@Output() closed = new EventEmitter<void>();

onRecord() {
  this.recordSelected.emit();
}

onManual() {
  this.manualSelected.emit();
}

onClose() {
  this.closed.emit();
}


}
