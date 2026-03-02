import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManualVisitPopup } from './manual-visit-popup';

describe('ManualVisitPopup', () => {
  let component: ManualVisitPopup;
  let fixture: ComponentFixture<ManualVisitPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManualVisitPopup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManualVisitPopup);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
