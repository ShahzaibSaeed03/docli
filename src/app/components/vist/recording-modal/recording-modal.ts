import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';

type RecordingTab = 'complaint' | 'notes';


@Component({
  selector: 'app-recording-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './recording-modal.html',
  styleUrl: './recording-modal.css',
})
export class RecordingModal implements OnDestroy {
  private _visible = false;

  @Input()
  set visible(value: boolean) {
    if (value && !this._visible) {
      // modal opened
      this._visible = true;
      this.resetRecordingSession(); 
    } else if (!value && this._visible) {
      // modal closed
      this._visible = false;
      this.stopTimer();
    }
  }
  get visible(): boolean {
    return this._visible;
  }
mediaRecorder!: MediaRecorder;
audioChunks: Blob[] = [];
recordedBlob!: Blob;

  @Output() closed = new EventEmitter<void>();
@Output() saveAndTranscript = new EventEmitter<any>();

  activeTab: RecordingTab = 'complaint';
  isPlaying = false; // always start paused

  private seconds = 0;
  timerDisplay = '00:00:00';
  private timerId: any = null;

  ngOnDestroy(): void {
    this.stopTimer();
  }

  /** Reset to 00:00 and paused */
  private resetRecordingSession(): void {
    this.seconds = 0;
    this.timerDisplay = this.formatTime(0);
    this.isPlaying = false;
    this.stopTimer();
  }

  /** Start timer counting */
  private startTimer(): void {
    this.stopTimer();
    this.timerId = setInterval(() => {
      this.seconds++;
      this.timerDisplay = this.formatTime(this.seconds);
    }, 1000);
  }

  /** Stop timer counting */
  private stopTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  /** Format seconds into hh:mm:ss */
  private formatTime(totalSeconds: number): string {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m
      .toString()
      .padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  /** Tab switch: reset to 0 and pause */
  setTab(tab: RecordingTab): void {
    if (this.activeTab !== tab) {
      this.activeTab = tab;
      this.resetRecordingSession();
    }
  }

  /** Toggle Play/Pause */
async togglePlay(): Promise<void> {
  if (!this.isPlaying) {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    this.mediaRecorder = new MediaRecorder(stream);
    this.audioChunks = [];

    this.mediaRecorder.ondataavailable = (event) => {
      this.audioChunks.push(event.data);
    };

    this.mediaRecorder.onstop = () => {
      this.recordedBlob = new Blob(this.audioChunks, { type: 'audio/m4a' });
    };

    this.mediaRecorder.start();
    this.startTimer();
  } else {
    this.mediaRecorder.stop();
    this.stopTimer();
  }

  this.isPlaying = !this.isPlaying;
}


  onClose(): void {
    this.closed.emit();
    this.visible = false;
  }

onSave(): void {
  if (!this.recordedBlob) return;

  this.saveAndTranscript.emit({
    blob: this.recordedBlob,
    type: this.activeTab
  });
}


}