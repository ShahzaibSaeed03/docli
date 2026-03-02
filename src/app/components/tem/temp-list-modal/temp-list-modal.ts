import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AddTemplatePayload } from '../shared/tem.model';
import { TempService } from '../shared/tem.service';


@Component({
  selector: 'app-temp-list-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './temp-list-modal.html',
  styleUrl: './temp-list-modal.css',
})
export class TempListModal {

  @Input() open = false;
  @Input() mode: 'add' | 'edit' | 'view' = 'add';
  @Input() data: any = {};

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<any>();

  form = {
    name: '',
    description: '',
    type: 'public',
    specialty: '',
    sections: [
      { title: 'Chief Complaint (CC)', description: '' },
      { title: 'Pharmacy/Contact no.', description: '' },
      { title: 'History of Present Illness (HPI)', description: '' },
      { title: 'Vitals', description: '' },
      { title: 'Past Medical History (PMH)', description: '' },
    ]
  };

  constructor(private tempService: TempService) { }

  ngOnChanges() {

    const defaultSections = [
      { title: 'Chief Complaint (CC)', description: '' },
      { title: 'Pharmacy/Contact no.', description: '' },
      { title: 'History of Present Illness (HPI)', description: '' },
      { title: 'Vitals', description: '' },
      { title: 'Past Medical History (PMH)', description: '' },
    ];

    // 🟡 ADD MODE → completely reset form
    if (this.mode === 'add') {
      this.form = {
        name: '',
        description: '',
        type: 'public',
        specialty: '',
        sections: JSON.parse(JSON.stringify(defaultSections))
      };
      return;
    }

    if (!this.data) return;

    // 🔵 VIEW MODE → only backend sections
    if (this.mode === 'view') {
      this.form = {
        name: this.data.name || '',
        description: this.data.description || '',
        type: this.data.type || 'public',
        specialty: this.data.specialty || '',
        sections: this.data.sections || []
      };
      return;
    }

    // 🟢 EDIT MODE → merge default + backend
    if (this.mode === 'edit') {

      const backendSections = this.data.sections || [];

      const mergedSections = defaultSections.map(def => {
        const found = backendSections.find(
          (s: any) => s.title === def.title
        );
        return found ? found : def;
      });

      this.form = {
        name: this.data.name || '',
        description: this.data.description || '',
        type: this.data.type || 'public',
        specialty: this.data.specialty || '',
        sections: mergedSections
      };
    }

  }

  get isReadonly() {
    return this.mode === 'view';
  }

  save() {

    const filteredSections = this.form.sections
      .filter(s => s.description && s.description.trim() !== '');

    const basePayload = {
      name: this.form.name.trim(),
      description: this.form.description.trim(),
      type: this.form.type as 'public' | 'private',
      specialty: this.form.specialty.trim(),
      sections: filteredSections
    };

    // 🔵 ADD MODE
    if (this.mode === 'add') {

      this.tempService.addTemplate(basePayload).subscribe({
        next: (res) => {
          this.submit.emit(res);
          this.close.emit();
        },
        error: (err) => console.error(err)
      });

    }

    // 🟢 EDIT MODE
    if (this.mode === 'edit') {

      const updatePayload = {
        id: this.data.id,
        ...basePayload
      };

      this.tempService.updateTemplate(updatePayload).subscribe({
        next: (res) => {
          this.submit.emit(res);
          this.close.emit();
        },
        error: (err) => console.error(err)
      });

    }

  }
}