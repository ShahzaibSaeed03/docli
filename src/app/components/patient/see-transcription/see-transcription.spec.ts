import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeeTranscription } from './see-transcription';

describe('SeeTranscription', () => {
  let component: SeeTranscription;
  let fixture: ComponentFixture<SeeTranscription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeeTranscription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeeTranscription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
