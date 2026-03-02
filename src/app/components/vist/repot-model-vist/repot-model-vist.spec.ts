import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepotModelVist } from './repot-model-vist';

describe('RepotModelVist', () => {
  let component: RepotModelVist;
  let fixture: ComponentFixture<RepotModelVist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepotModelVist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RepotModelVist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
