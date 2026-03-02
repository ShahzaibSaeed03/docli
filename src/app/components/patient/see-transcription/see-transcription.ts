import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';
import { VistService } from '../../vist/shared/services/vist.service';
import { marked } from 'marked';

@Component({
  selector: 'app-see-transcription',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './see-transcription.html',
  styleUrl: './see-transcription.css',
})
export class SeeTranscription implements OnInit {

  visit: any;
  report = '';
  htmlReport = '';

  constructor(
    private location: Location,
    private router: Router,
    private vistService: VistService
  ) {}

  ngOnInit() {

    // ⭐ get visit from navigation
    const state:any = history.state;
    this.visit = state?.visit;

    if (!this.visit?.visit_id) return;

    // ⭐ call API
    this.vistService.generateReport({
      visitId: this.visit.visit_id
    })
    .subscribe((res:any)=>{

      this.report = res?.report || '';

      // ⭐ convert markdown → html
      this.htmlReport = marked.parse(this.report) as string;

    });
  }

  goBack(){
    this.location.back();
  }
}