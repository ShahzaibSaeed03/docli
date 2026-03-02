import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoaderService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  show() {
    document.body.classList.add('overflow-hidden');
    this.loadingSubject.next(true);
  }

  hide() {
    document.body.classList.remove('overflow-hidden');
    this.loadingSubject.next(false);
  }
}
