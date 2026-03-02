import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoint';

@Injectable({ providedIn: 'root' })
export class UserService {

  constructor(private http: HttpClient) {}

  // CREATE
  addPatient(payload: any) {
    return this.http.post(
      API_ENDPOINTS.visit.list,
      payload
    );
  }

  // GET
  getPatient(id: number) {
    return this.http.get(
      `${API_ENDPOINTS.user.getPatient}?id=${id}`
    );
  }

  // DELETE
  deletePatient(id: number) {
    return this.http.delete(
      `${API_ENDPOINTS.user.deletePatient}?id=${id}`
    );
  }

  // LIST
  listPatients() {
    return this.http.get(
      API_ENDPOINTS.user.listPatients
    );
  }
}
