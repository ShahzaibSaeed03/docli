import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { VistService } from '../../vist/shared/services/vist.service';

@Component({
  selector: 'app-speaker-model-popup',
  standalone:true,
  imports:[CommonModule],
  templateUrl:'./speaker-model-popup.html',
  styleUrl:'./speaker-model-popup.css'
})
export class SpeakerModelPopup implements OnInit, OnChanges {

  @Input() visible=false;
  @Input() visit:any;
  @Input() type:'complaint'|'notes'='complaint';

  @Output() closed=new EventEmitter<void>();

  audioUrl='';

  constructor(private vistService:VistService){}

  // ⭐ FIRST OPEN
  ngOnInit(){
    if(this.visible){
      this.loadAudio();
    }
  }

  // ⭐ WHEN TYPE OR VISIT CHANGES
  ngOnChanges(changes:SimpleChanges){

    if(changes['visit'] || changes['type']){
      this.loadAudio();
    }
  }

  private loadAudio(){

    if(!this.visit) return;

    const fileKey =
      this.type==='complaint'
        ? this.visit.voicePathComplaint
        : this.visit.voicePathDoctor;

    if(!fileKey) return;

    this.vistService.getAudioUrl(fileKey)
      .subscribe((res:any)=>{
        this.audioUrl = res?.signedUrl || res?.data?.signedUrl || '';
      });
  }

  get transcript(){
    return (
      this.type==='complaint'
        ? this.visit?.rawTranscription?.complaintTranscription?.transcript
        : this.visit?.rawTranscription?.doctorTranscription?.transcript
    ) || [];
  }

  close(){
    this.closed.emit();
    this.audioUrl='';
  }

  formatTime(ms:number){
    const sec=Math.floor(ms/1000);
    const m=Math.floor(sec/60).toString().padStart(2,'0');
    const s=(sec%60).toString().padStart(2,'0');
    return `${m}:${s}`;
  }
}