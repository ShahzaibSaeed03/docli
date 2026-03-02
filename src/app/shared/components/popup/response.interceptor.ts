import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpResponse
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';
import { PopupService } from '../service/popup.service';

@Injectable()
export class ResponseInterceptor implements HttpInterceptor {

  constructor(private popup: PopupService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    return next.handle(req).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          if (event.body?.status === false) {
            this.popup.error(event.body.message);
          }
        }
      })
    );
  }
}
