import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-repot-model-vist',
  imports: [CommonModule],
  templateUrl: './repot-model-vist.html',
  styleUrl: './repot-model-vist.css',
})
export class RepotModelVist {


  @Input() visible: boolean = false;
  @Input() visit: any;

  @Output() closed = new EventEmitter<void>();
  @Output() record = new EventEmitter<'complaint' | 'notes'>();
  @Output() generate = new EventEmitter<void>();



  close() {
    this.closed.emit();
  }

  startRecording(type: 'complaint' | 'notes') {
    this.record.emit(type);
  }

  generateTranscript() {
    this.generate.emit();
  }
  get hasComplaint(): boolean {
  return !!this.visit?.rawTranscription?.complaintTranscription;
}

get hasNotes(): boolean {
  return !!this.visit?.rawTranscription?.doctorTranscription;
}

}

