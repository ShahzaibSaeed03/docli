import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Deatils } from './deatils';

describe('Deatils', () => {
  let component: Deatils;
  let fixture: ComponentFixture<Deatils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Deatils]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Deatils);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
