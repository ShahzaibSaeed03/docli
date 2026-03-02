import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TempListModal } from './temp-list-modal';

describe('TempListModal', () => {
  let component: TempListModal;
  let fixture: ComponentFixture<TempListModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TempListModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TempListModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
