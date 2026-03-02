import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TempListModal } from "../temp-list-modal/temp-list-modal";
import { TemplateMode } from '../template-mode.type';
import { TempService } from '../shared/tem.service';
import { TemplateItem } from '../shared/tem.model';

@Component({
  selector: 'app-temp-list-view',
  imports: [CommonModule, FormsModule, TempListModal],
  templateUrl: './temp-list-view.html',
  styleUrl: './temp-list-view.css',
})
export class TempListView implements OnInit {

  showModal = false;
  modalMode: TemplateMode = 'add';
  selectedTemplate!: TemplateItem;

  templates: TemplateItem[] = [];
  loading = false;

  constructor(private tempService: TempService) {}

  ngOnInit(): void {
    this.loadTemplates();
  }

  loadTemplates() {
    this.loading = true;

    this.tempService.getTemplates().subscribe({
      next: (res) => {
        if (res.status) {
          this.templates = res.data;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  openView(t: TemplateItem) {
    this.modalMode = 'view';
    this.selectedTemplate = { ...t };
    this.showModal = true;
  }

  openAdd() {
    this.modalMode = 'add';
    this.selectedTemplate = {} as TemplateItem;
    this.showModal = true;
  }

  openEdit(t: TemplateItem) {
    this.modalMode = 'edit';
    this.selectedTemplate = { ...t };
    this.showModal = true;
  }

handleSubmit(_: any) {
  this.showModal = false;
  this.loadTemplates();
}

}