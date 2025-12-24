import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Sidebar } from "../shares/sidebar/sidebar";
import { RecordingModal } from "../recording-modal/recording-modal";
import { RouterLink } from "@angular/router";

interface Patient {
  id: number;
  name: string;
  complaints: string;
  doctorNotes: string;
  visitDate: string; // e.g. '11/05/2025'
}

@Component({
  selector: 'app-patient-list',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, Sidebar, RecordingModal, RouterLink],
  templateUrl: './patient-list.html',
  styleUrls: ['./patient-list.css'],
})
export class PatientList {
  searchTerm = '';

  patients: Patient[] = [
    {
      id: 1,
      name: 'John Doe',
      complaints: 'Headache and dizziness',
      doctorNotes: 'Monitor blood pressure. Follow up in 1 week.',
      visitDate: '11/05/2025',
    },
    {
      id: 2,
      name: 'Jane Smith',
      complaints: 'Chest pain during exercise',
      doctorNotes: 'ECG ordered, avoid heavy activity.',
      visitDate: '11/05/2025',
    },
    {
      id: 3,
      name: 'Michael Johnson',
      complaints: 'Lower back pain',
      doctorNotes: 'Physiotherapy recommended.',
      visitDate: '11/05/2025',
    },
    {
      id: 4,
      name: 'Emma Brown',
      complaints: 'Shortness of breath',
      doctorNotes: 'Check oxygen saturation, chest X-ray.',
      visitDate: '11/05/2025',
    },
    {
      id: 5,
      name: 'Chris Lee',
      complaints: 'Seasonal allergies',
      doctorNotes: 'Antihistamines prescribed.',
      visitDate: '11/05/2025',
    },
    {
      id: 6,
      name: 'Sara Wilson',
      complaints: 'Stomach discomfort',
      doctorNotes: 'Test for H. pylori, diet modification.',
      visitDate: '11/05/2025',
    },
    {
      id: 7,
      name: 'David Miller',
      complaints: 'Chronic fatigue',
      doctorNotes: 'Blood test ordered, sleep evaluation.',
      visitDate: '11/05/2025',
    },
    {
      id: 8,
      name: 'Sophia Davis',
      complaints: 'Anxiety and stress',
      doctorNotes: 'Refer to counseling, relaxation techniques.',
      visitDate: '11/05/2025',
    },
    {
      id: 9,
      name: 'Liam Martinez',
      complaints: 'Knee pain after sports',
      doctorNotes: 'MRI suggested, rest and ice.',
      visitDate: '11/05/2025',
    },
 
   
  ];

  get filteredPatients(): Patient[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.patients;
    }
    return this.patients.filter((p) => {
      return (
        p.name.toLowerCase().includes(term) ||
        p.complaints.toLowerCase().includes(term) ||
        p.doctorNotes.toLowerCase().includes(term)
      );
    });
  }

  get totalCount(): number {
    return this.patients.length;
  }

  get showingCount(): number {
    return this.filteredPatients.length;
  }

  get rangeLabel(): string {
    // Simple label; you can add real pagination later
    return `Showing 1-${this.showingCount} of ${this.totalCount}`;
  }

  onSearch(term: string): void {
    this.searchTerm = term;
  }

 showRecordingModal = false;

  onAddNewPatient(): void {
    this.showRecordingModal = true; 
  }

  onRecordingModalClosed(): void {
    this.showRecordingModal = false;
  }

  onRecordingSaved(): void {
    console.log('Save & Transcript clicked from modal');
    this.showRecordingModal = false;
  }
  onViewTranscription(patient: Patient): void {
    // TODO: open transcription page/modal
    console.log('View transcription for:', patient);
  }

  onPlayComplaints(patient: Patient): void {
    // TODO: play audio for complaints
    console.log('Play complaints audio for:', patient);
  }

  onPlayDoctorNotes(patient: Patient): void {
    // TODO: play audio for doctor notes
    console.log('Play doctor notes audio for:', patient);
  }

  logout(): void {
    // TODO: implement logout logic
    console.log('Logout clicked');
  }
}
