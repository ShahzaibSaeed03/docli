import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { Sidebar } from '../shares/sidebar/sidebar';

@Component({
  selector: 'app-patient-detail',
  imports: [Sidebar],
  templateUrl: './patient-detail.html',
  styleUrl: './patient-detail.css',
})
export class PatientDetail {
  constructor(private location: Location) {}

  onBack(): void {
    this.location.back(); 
  }
}
