import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonCodeValues } from './common-code-values';

describe('CommonCodeValues', () => {
  let component: CommonCodeValues;
  let fixture: ComponentFixture<CommonCodeValues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonCodeValues]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonCodeValues);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
