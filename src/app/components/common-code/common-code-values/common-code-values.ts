import { Component } from '@angular/core';
import { CommonCode } from '../common-code/common-code';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-common-code-values',
  imports: [CommonModule,FormsModule],
  templateUrl: './common-code-values.html',
  styleUrl: './common-code-values.css',
})
export class CommonCodeValues {
  values = [
    { id: 'C0000-01', value: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', value: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', value: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', value: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', value: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', value: 'CODE 001', status: 'Active' },
  ];

  openAdd() {
    // open add value modal
  }

  openEdit(value: any) {
    // open edit value modal
  }

  delete(value: any) {
    // delete confirmation
  }
}
