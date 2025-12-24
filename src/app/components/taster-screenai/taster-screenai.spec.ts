import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasterScreenai } from './taster-screenai';

describe('TasterScreenai', () => {
  let component: TasterScreenai;
  let fixture: ComponentFixture<TasterScreenai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasterScreenai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasterScreenai);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
