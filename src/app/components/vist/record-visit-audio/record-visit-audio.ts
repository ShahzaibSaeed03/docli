import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { VistService } from '../shared/services/vist.service';

@Component({
  selector: 'app-record-visit-audio',
  imports: [CommonModule],
  templateUrl: './record-visit-audio.html'
})
export class RecordVisitAudio {

  @Output() closed = new EventEmitter<void>();
@Output() transcriptionCompleted = new EventEmitter<any>();

  isRecording = false;
  mediaRecorder!: MediaRecorder;
  audioChunks: Blob[] = [];
  transcriptionText = '';
  isProcessing = false;
isEditMode = false;

  constructor(private vistService :VistService) {}

  async toggleRecording() {
    if (!this.isRecording) {
      await this.startRecording();
    } else {
      this.stopRecording();
    }
  }

  async startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    this.mediaRecorder = new MediaRecorder(stream);
    this.audioChunks = [];

    this.mediaRecorder.ondataavailable = (event) => {
      this.audioChunks.push(event.data);
    };

    this.mediaRecorder.onstop = () => {
      const audioBlob = new Blob(this.audioChunks, { type: 'audio/mpeg' });
      this.sendToBackend(audioBlob);
    };

    this.mediaRecorder.start();
    this.isRecording = true;
  }

  stopRecording() {
    this.mediaRecorder.stop();
    this.isRecording = false;
    this.isProcessing = true;
  }

  sendToBackend(audioBlob: Blob) {
    const formData = new FormData();
    formData.append('file', audioBlob, 'recording.mp3');

this.vistService.transcribeAudio(audioBlob).subscribe({
  next: (res: any) => {
   console.log(res);

    const taskId = res.data.taskId;

    // You may need to poll:
    this.checkTranscription(taskId);  }
});

  }
checkTranscription(taskId: string) {

  const interval = setInterval(() => {

    this.vistService.getTranscriptionResult(taskId).subscribe({
      next: (res: any) => {

        const status = res.data.status;
if (status === 'SUCCESS') {

  clearInterval(interval);

  const processAudioData = res.data; // 🔥 entire data object

  this.vistService.getVisitDetails(processAudioData)
    .subscribe({
      next: (details: any) => {

        this.transcriptionCompleted.emit(details.data);

        this.isProcessing = false;
      },
      error: () => {
        this.isProcessing = false;
      }
    });
}





        if (status === 'FAILED') {
          clearInterval(interval);
          this.isProcessing = false;  // 🔥 spinner stop
        }

        // Agar status PENDING ya PROCESSING hai
        // to spinner automatically chalta rahega
      },
      error: () => {
        clearInterval(interval);
        this.isProcessing = false; // 🔥 error case
      }
    });

  }, 4000);
}



  onClose() {
    this.closed.emit();
  }
}
