import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TemplateMode, MyTemplatesModel } from './my-templates-model/my-templates-model';

@Component({
  selector: 'app-my-templates',
  imports: [CommonModule, MyTemplatesModel],
  templateUrl: './my-templates.html',
  styleUrl: './my-templates.css',
})
export class MyTemplates {


  showModal = false;
  modalMode: TemplateMode = 'select';
  selectedTemplate: any = {};

  openSelect(template: any) {
    this.modalMode = 'select';
    this.selectedTemplate = { ...template };
    this.showModal = true;
  }

  openView(template: any) {
    this.modalMode = 'view';
    this.selectedTemplate = { ...template };
    this.showModal = true;
  }

  openEdit(template: any) {
    this.modalMode = 'edit';
    this.selectedTemplate = { ...template };
    this.showModal = true;
  }
  templates = [
    { name: 'Neurology', type: 'System', selected: true },
    { name: 'Cardiology', type: 'System', selected: false },
    { name: 'Urology', type: 'System', selected: false },
    { name: 'Surgery', type: 'System', selected: false },
    { name: 'Nephrology', type: 'Custome', selected: false },
    { name: 'Radiology', type: 'Custome', selected: false },
  ];

  select(tpl: any) {
    this.templates.forEach(t => (t.selected = false));
    tpl.selected = true;
  }
}
