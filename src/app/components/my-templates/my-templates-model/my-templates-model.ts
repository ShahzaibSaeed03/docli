import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
 
export type TemplateMode = 'select' | 'view' | 'edit';


@Component({
  selector: 'app-my-templates-model',
  imports: [CommonModule,FormsModule],
  templateUrl: './my-templates-model.html',
  styleUrl: './my-templates-model.css',
})
export class MyTemplatesModel {
 @Input() open = false;
  @Input() mode: TemplateMode = 'select';
  @Input() data: any = {};

  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<any>();

  get isReadonly() {
    return this.mode === 'view' || this.mode === 'select';
  }

  onSubmit() {
    this.submit.emit(this.data);
  }
}
