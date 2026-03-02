import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-manual-visit-popup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './manual-visit-popup.html',
})
export class ManualVisitPopup {

  @Input() visit: any = null;
  @Output() closed = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<any>();
  @Input() isEditMode: boolean = false;


  form: FormGroup;

  constructor(private fb: FormBuilder) {
this.form = this.fb.group({
  patientId: [''],
  patientName: [''],
  patientDob: [''],
  visitDatetime: [''],
});

  }

ngOnChanges() {
  if (this.visit) {
    this.form.patchValue({
      patientId: this.visit.patientId || '',
      patientName: this.visit.patientName || '',
      patientDob: this.visit.patientDob || '',
      visitDatetime: this.visit.visitDatetime
        ? this.visit.visitDatetime.substring(0, 16)
        : '',
      transcript: this.visit.transcript || ''
    });
  } else {
    this.form.reset();
  }
}


  onSubmit() {
    this.submitted.emit(this.form.value);
  }

  oncancel() {
    this.closed.emit();
  }
}
