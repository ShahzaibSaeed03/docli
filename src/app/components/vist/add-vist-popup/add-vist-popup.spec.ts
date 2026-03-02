import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddVistPopup } from './add-vist-popup';

describe('AddVistPopup', () => {
  let component: AddVistPopup;
  let fixture: ComponentFixture<AddVistPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddVistPopup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddVistPopup);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
