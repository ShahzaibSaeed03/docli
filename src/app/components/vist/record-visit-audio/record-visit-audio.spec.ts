import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecordVisitAudio } from './record-visit-audio';

describe('RecordVisitAudio', () => {
  let component: RecordVisitAudio;
  let fixture: ComponentFixture<RecordVisitAudio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordVisitAudio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecordVisitAudio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
