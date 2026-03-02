import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopupService } from '../../service/popup.service';
import { PopupConfig } from '../popup.model';

@Component({
  selector: 'app-popup',
  imports: [CommonModule],
  templateUrl: './popup.html',
  styleUrl: './popup.css',
})
export class Popup {

  popup!: PopupConfig & { show: boolean };

  constructor(private popupService: PopupService) {
    this.popupService.popup$.subscribe(p => this.popup = p);
  }

  confirm() {
    this.popup?.onConfirm?.();
    this.popupService.close();
  }

  cancel() {
    this.popup?.onCancel?.();
    this.popupService.close();
  }
}
