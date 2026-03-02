import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoint';
import { AddTemplatePayload, TemplateListResponse, UpdateTemplatePayload } from './tem.model';

@Injectable({ providedIn: 'root' })
export class TempService {

  constructor(private http: HttpClient) {}

  addTemplate(payload: AddTemplatePayload): Observable<any> {
    return this.http.post(API_ENDPOINTS.template.add, payload);
  }
  getTemplates(): Observable<TemplateListResponse> {
    return this.http.get<TemplateListResponse>(API_ENDPOINTS.template.list);
  }
  updateTemplate(payload: UpdateTemplatePayload) {
  return this.http.post(API_ENDPOINTS.template.update, payload);
}
}