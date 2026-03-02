import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PopupConfig } from '../popup/popup.model';

interface PopupState extends PopupConfig {
  show: boolean;
}

@Injectable({ providedIn: 'root' })
export class PopupService {

  private popupSubject = new BehaviorSubject<PopupState>({
    show: false,
    type: 'error',
    message: '',
  });

  popup$ = this.popupSubject.asObservable();

  error(message: string, title = 'Error') {
    this.popupSubject.next({
      show: true,
      type: 'error',
      title,
      message,
    });
  }

  confirm(config: PopupConfig) {
    this.popupSubject.next({
      show: true,
      ...config,
      type: 'confirm',
    });
  }

  close() {
    this.popupSubject.next({
      show: false,
      type: 'error',
      message: '',
    });
  }
}
