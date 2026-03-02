import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AddVistPopup } from '../../vist/add-vist-popup/add-vist-popup';
import { ManualVisitPopup } from '../../vist/manual-visit-popup/manual-visit-popup';
import { VistService } from '../shared/services/vist.service';
import { RecordVisitAudio } from "../record-visit-audio/record-visit-audio";
import { RecordingModal } from "../recording-modal/recording-modal";
import { Router } from '@angular/router';
import { RepotModelVist } from "../repot-model-vist/repot-model-vist";
import { SpeakerModelPopup } from "../speaker-model-popup/speaker-model-popup";


@Component({
  selector: 'app-all-vist',
  imports: [
    CommonModule,
    AddVistPopup,
    ManualVisitPopup,
    RecordVisitAudio,
    RecordingModal,
    RepotModelVist,
    SpeakerModelPopup
  ],
  templateUrl: './all-vist.html',
  styleUrl: './all-vist.css',
})
export class AllVist implements OnInit {

  visits: any[] = [];
  selectedVisit: any = null;
  isEditMode = false;
  showRecordingModal = false;
  currentVisit: any = null;
  recordingType: 'complaint' | 'notes' = 'complaint';
  showReportModal = false;

  showAddVisitPopup = false;
  showRecordPopup = false;
  showManualModal = false;
  showSpeaker = false;

  constructor(private vistService: VistService, private router: Router
  ) { }

  ngOnInit(): void {
    this.getVisits();
  }
  openSpeaker(visit: any) {
    this.currentVisit = visit;
    this.showSpeaker = true;
  }
  /* ================= GET VISITS ================= */
  getVisits(): void {
    this.vistService.listVisits().subscribe({
      next: (res: any) => {
        this.visits = res.data ?? [];
      },
      error: (err) => {
        console.error('Visit list error:', err);
      }
    });
  }
  onEditVisit(visit: any): void {
    this.selectedVisit = visit;
    this.isEditMode = true;
    this.showManualModal = true;
  }

  handleAudioClick(visit: any, type: 'complaint' | 'notes') {

    this.currentVisit = visit;
    this.recordingType = type;

    const transcript =
      type === 'complaint'
        ? visit?.rawTranscription?.complaintTranscription?.transcript
        : visit?.rawTranscription?.doctorTranscription?.transcript;

    if (transcript?.length) {
      this.showSpeaker = true;
      this.showRecordingModal = false;
      this.showReportModal = false;
      return;
    }

    this.showSpeaker = false;
    this.showRecordingModal = true;
  }

  handleVisitAction(visit: any) {

    // report already generated
    if (this.hasNotes(visit)) {
      this.router.navigate(['/dashboard/see-transcription'], {
        state: { visit }
      });
      return;
    }

    // open report popup
    this.currentVisit = visit;
    this.showReportModal = true;
  }



  /* ================= OPEN FIRST POPUP ================= */
  onAddNewVisit(): void {
    this.showAddVisitPopup = true;
  }
  openRecordingModal(visit: any, type: 'complaint' | 'notes') {
    this.currentVisit = visit;
    this.recordingType = type;
    this.showRecordingModal = true;
  }

  openRecordPopup(): void {
    this.showAddVisitPopup = false;
    this.showRecordPopup = true;
  }

  openManualVisit(): void {
    this.showAddVisitPopup = false;
    this.showManualModal = true;
  }

  handleTranscription(data: any) {

    this.showRecordPopup = false;

    this.selectedVisit = {
      patientId: data.patientId || '',
      patientName: data.patientName || '',
      patientDob: data.patientDob || '',
      visitDatetime: data.visitDatetime
        ? data.visitDatetime.substring(0, 16)
        : ''
    };

    this.isEditMode = false;   // 🔥 important
    this.showManualModal = true;
  }


  hasSpeaker(v: any, type: 'complaint' | 'notes'): boolean {

    const list =
      type === 'complaint'
        ? v?.rawTranscription?.complaintTranscription?.transcript
        : v?.rawTranscription?.doctorTranscription?.transcript;

    return Array.isArray(list) && list.length > 0;
  }

  /* ================= SAVE FROM MANUAL ================= */
  onVistAdded(data: any): void {

    if (this.isEditMode) {

      const updatePayload = {
        visitId: this.selectedVisit.visit_id, voicePathComplaint: this.selectedVisit.voicePathComplaint || null,
        voicePathDoctor: this.selectedVisit.voicePathDoctor || null,
        rawTranscription: this.selectedVisit.rawTranscription || {},
        notes: '',  // you must send this
        status: this.selectedVisit.status || 'not_started'
      };

      this.vistService.updateVisit(updatePayload).subscribe({
        next: () => this.resetModal()
      });

    } else {

      const addPayload = {
        patientId: data.patientId || null,
        patientName: data.patientName,
        patientDob: data.patientDob,
        visitDatetime: new Date(data.visitDatetime).toISOString()
      };

      this.vistService.addVisit(addPayload).subscribe({
        next: () => this.resetModal()
      });
    }
  }



  resetModal(): void {
    this.showManualModal = false;
    this.selectedVisit = null;
    this.isEditMode = false;
    this.getVisits();
  }

  handleRecordingSave(data: any) {

    const audioBlob: Blob = data.blob;
    const recordingType: 'complaint' | 'notes' = data.type;

    // ⭐ REAL TYPE from recorder
    const contentType = audioBlob.type || 'audio/webm';
    const extension = contentType.split('/')[1];

    // ⭐ Correct filename
    const filename =
      recordingType === 'complaint'
        ? `complaint_${Date.now()}.${extension}`
        : `notes_${Date.now()}.${extension}`;

    console.log('Blob type:', contentType);
    console.log('Filename:', filename);

    // 1️⃣ Generate signed url
    this.vistService.generateUploadUrl({
      filename: filename,
      contentType: contentType
    }).subscribe(async (res: any) => {

      const signedUrl = res.data.signedUrl;
      const s3Key = res.data.s3Key;

      try {

        // 2️⃣ Upload to S3 (IMPORTANT → fetch, no auth headers)
        await fetch(signedUrl, {
          method: 'PUT',
          headers: { 'Content-Type': contentType },
          body: audioBlob
        });

        // 3️⃣ Create transcription task
        this.vistService.transcribe({
          visitId: this.currentVisit.visit_id
          ,   // ⭐ REQUIRED
          s3Key: s3Key,
          type: recordingType
        })
          .subscribe((taskRes: any) => {
            const taskId = taskRes.data.taskId;
            this.pollTranscription(taskId, s3Key);
          });


      } catch (e) {
        console.error('Upload failed', e);
      }

    });
  }


  pollTranscription(taskId: string, s3Key: string) {

    const interval = setInterval(() => {

      this.vistService.getTranscription(taskId)
        .subscribe((res: any) => {

          if (res?.data?.status !== 'SUCCESS') return;

          clearInterval(interval);

          const result = res.data.result;

          // ⭐ FIX nested transcript problem
          const transcriptList = Array.isArray(result.transcript)
            ? result.transcript
            : result.transcript?.transcript || [];

          const transcriptStatus =
            result.status || result.transcript?.status || 'done';

          const updatePayload = {
            visit_id: this.currentVisit.visit_id,
            rawTranscription: {
              ...(this.recordingType === 'complaint'
                ? {
                  complaintTranscription: {
                    transcript: transcriptList,
                    status: transcriptStatus
                  }
                }
                : {
                  doctorTranscription: {
                    transcript: transcriptList,
                    status: transcriptStatus
                  }
                })
            }
          };


          this.vistService.updateVisit(updatePayload)
            .subscribe(() => {
              this.getVisits();
              this.showRecordingModal = false;
            });

        });

    }, 4000);
  }


  generateReport() {

    if (!this.currentVisit) return;

    this.vistService.generateReport({
      visitId: this.currentVisit.visit_id
    })
      .subscribe((res: any) => {

        // optional → store report text
        console.log('REPORT:', res.report);

        // refresh list so notes updated
        this.getVisits();

        // close popup
        this.showReportModal = false;

        // go to report page
        this.router.navigate(
          ['/dashboard/see-transcription'],
          { state: { visit: this.currentVisit, report: res.report } }
        );

      });
  }

  hasNotes(v: any): boolean {
    return !!v?.notes && v.notes.trim() !== '';
  }

  hasComplaint(v: any): boolean {
    return !!v?.rawTranscription?.complaintTranscription?.transcript?.length;
  }

  hasDoctor(v: any): boolean {
    return !!v?.rawTranscription?.doctorTranscription;
  }


}
