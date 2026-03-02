import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { UserService } from '../service/user.service';
import { AddVistPopup } from "../../vist/add-vist-popup/add-vist-popup";
import { ManualVisitPopup } from "../../vist/manual-visit-popup/manual-visit-popup";
import { VistService } from '../../vist/shared/services/vist.service';


@Component({
  selector: 'app-patient-list',
  imports: [CommonModule, RouterLink, AddVistPopup, ManualVisitPopup],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.css',
})
export class PatientList implements OnInit {

showRecordingModal = false;
showManualModal = false;

  patients: any[] = [];

  constructor(private userService: UserService , private vistService: VistService) {}

  ngOnInit(): void {
    this.getVisits()
    this.getPatients();
  }


openManualVisit(): void {
  this.showRecordingModal = false;
  this.showManualModal = true;
}

  // showRecordingModal = false;
  // patients = Array.from({ length: 8 }).map(() => ({
  //   name: 'Patient Name here',
  //   date: '11/05/2025',
  // }));

    getPatients(): void {
    this.userService.listPatients().subscribe({
      next: (res: any) => {
        console.log('Patient list response:', res);

        // adjust based on API response structure
        this.patients = res.data ?? [];
      },
      error: (err) => {
        console.error('Patient list error:', err);
      }
    });
  }
getVisits(): void {
  this.vistService.listVisits().subscribe({
    next: (res: any) => {
      console.log('Visit list:', res);
    },
    error: (err) => {
      console.error('Visit list error:', err);
    }
  });
}
  onAddNewPatient(): void {
    this.showRecordingModal = true;
  }

  onRecordingModalClosed(): void {
    this.showRecordingModal = false;
  }
  
  onAddNewPantient():void{
 this.showRecordingModal = true;
  }
  onRecordingSaved(): void {
    console.log('Save & Transcript clicked from modal');
    this.showRecordingModal = false;
  }
 onVistAdded(data: any): void {

  const payload = {
    ...data,
    patientId: data.patientId?.trim() === '' ? null : data.patientId,
    visitDatetime: new Date(data.visitDatetime).toISOString()
  };

  this.vistService.addVisit(payload).subscribe({
    next: () => {
      this.showManualModal = false;
      this.getPatients();
    },
    error: (err) => {
      console.error('Add visit error:', err);
    }
  });
}


}
