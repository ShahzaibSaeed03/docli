import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../../../../core/constants/api-endpoint';

@Injectable({ providedIn: 'root' })
export class VistService {

  constructor(private http: HttpClient) {}

  /* ================= VISIT ================= */

  addVisit(payload: any) {
    return this.http.post(API_ENDPOINTS.visit.add, payload);
  }

  listVisits() {
    return this.http.get(API_ENDPOINTS.visit.list);
  }

  updateVisit(payload: any) {
    return this.http.post(API_ENDPOINTS.visit.update, payload);
  }

  /* ================= STT (NEW FLOW) ================= */

  // 1️⃣ Generate pre-signed upload URL
  generateUploadUrl(payload: {
    filename: string;
    contentType: string;
  }) {
    return this.http.post(API_ENDPOINTS.stt.generateUploadUrl, payload);
  }

  // 2️⃣ Upload file directly to S3
  uploadToS3(url: string, file: Blob) {
    return this.http.put(url, file, {
      headers: { 'Content-Type': file.type }
    });
  }

  // 3️⃣ Create transcription task
  transcribe(payload: {
    visitId: string;
    s3Key: string;
    type: 'complaint' | 'notes';
  }) {
    return this.http.post(API_ENDPOINTS.stt.transcribe, payload);
  }

  // 4️⃣ Poll transcription result
  getTranscription(taskId: string) {
    return this.http.get(API_ENDPOINTS.stt.getTranscription(taskId));
  }
getTranscriptionResult(taskId: string) {
  return this.http.get(`${API_ENDPOINTS.visit.processAudio}/${taskId}`);
}
  /* ================= CHAT ================= */
transcribeAudio(file: Blob) {
  const formData = new FormData();
  formData.append('audio', file);   // 🔥 MUST be 'audio'

  return this.http.post(API_ENDPOINTS.visit.processAudio, formData);
}
  getVisitDetails(payload: any) {
    return this.http.post(API_ENDPOINTS.chat.getVisitDetails, payload);
  }

  generateReport(payload: any) {
    return this.http.post(API_ENDPOINTS.chat.getReport, payload);
  }

  getReportByVisit(visitId: string){
  return this.http.post(API_ENDPOINTS.chat.getReport,{ visitId });
}

getAudioUrl(fileKey: string) {
  return this.http.get(
    `${API_ENDPOINTS.stt.generateDownloadUrl}/${fileKey}`
  );
}
}
