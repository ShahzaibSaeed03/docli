import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pacakages } from './pacakages';

describe('Pacakages', () => {
  let component: Pacakages;
  let fixture: ComponentFixture<Pacakages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pacakages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pacakages);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
