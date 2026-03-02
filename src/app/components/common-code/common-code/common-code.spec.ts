import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonCode } from './common-code';

describe('CommonCode', () => {
  let component: CommonCode;
  let fixture: ComponentFixture<CommonCode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonCode]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonCode);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
