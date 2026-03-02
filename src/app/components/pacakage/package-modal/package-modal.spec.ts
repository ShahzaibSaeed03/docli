import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageModal } from './package-modal';

describe('PackageModal', () => {
  let component: PackageModal;
  let fixture: ComponentFixture<PackageModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackageModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackageModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
