import { environment } from "../../../environments/environments";

const BASE_URL = environment.api.baseUrl;

export const API_ENDPOINTS = {

  /* ================= AUTH ================= */
  auth: {
    login: `${BASE_URL}/auth/login`,
    register: `${BASE_URL}/auth/register`,
    refresh: `${BASE_URL}/auth/refresh`,
    logout: `${BASE_URL}/auth/logout`,
    me: `${BASE_URL}/auth/me`,
    verify: `${BASE_URL}/auth/verify`,
  },

  /* ================= USER / PATIENT ================= */
  user: {
    addPatient: `${BASE_URL}/user/patient`,
    getPatient: `${BASE_URL}/user/patient`,
    deletePatient: `${BASE_URL}/user/patient`,
    listPatients: `${BASE_URL}/user/patient/list`,
    addVisit: `${BASE_URL}/user/patient/add-visit`,
    updateVisit: `${BASE_URL}/user/patient/update-visit`,
  },

  /* ================= VISIT ================= */
  visit: {
    list: `${BASE_URL}/visit/list`,
    add: `${BASE_URL}/visit/add`,
    update: `${BASE_URL}/visit/update`,
    remove: `${BASE_URL}/visit/remove`,
    get: `${BASE_URL}/visit`,
    processAudio: `${BASE_URL}/visit/process-audio`,
    transcriptionResult: (taskId: string) =>
      `${BASE_URL}/visit/process-audio/${taskId}`,
  },
  stt: {
    generateUploadUrl: `${BASE_URL}/stt/generate-upload-url`,
    transcribe: `${BASE_URL}/stt/transcribe`,
    getTranscription: (taskId: string) =>
      `${BASE_URL}/stt/transcribe/${taskId}`,
    downloadUrl: `${BASE_URL}/stt/generate-download-url`,
    generateDownloadUrl: `${BASE_URL}/stt/generate-download-url`


  },
  /* ================= CHAT ================= */
  chat: {
    generate: `${BASE_URL}/chat/generate`,
    getReport: `${BASE_URL}/chat/get-report`,
    getVisitDetails: `${BASE_URL}/chat/visit/get-details`,
  },

  /* ================= TEMPLATE ================= */
  template: {
    add: `${BASE_URL}/user/template/add`,
    list: `${BASE_URL}/user/template/list`,
    update: `${BASE_URL}/user/template/update`,
  },
};
