import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-common-code',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './common-code.html',
  styleUrl: './common-code.css',
})
export class CommonCode {
  codes = [
    { id: 'C0000-01', shortName: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', shortName: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', shortName: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', shortName: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', shortName: 'CODE 001', status: 'Active' },
    { id: 'C0000-01', shortName: 'CODE 001', status: 'Active' },
  ];

  openAdd() {
    // open add modal
  }

  openEdit(code: any) {
    // open edit modal
  }

  delete(code: any) {
    }
}
