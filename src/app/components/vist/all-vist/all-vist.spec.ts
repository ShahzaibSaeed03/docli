import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllVist } from './all-vist';

describe('AllVist', () => {
  let component: AllVist;
  let fixture: ComponentFixture<AllVist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllVist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllVist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
