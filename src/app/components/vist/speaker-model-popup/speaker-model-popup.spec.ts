import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeakerModelPopup } from './speaker-model-popup';

describe('SpeakerModelPopup', () => {
  let component: SpeakerModelPopup;
  let fixture: ComponentFixture<SpeakerModelPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpeakerModelPopup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpeakerModelPopup);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
