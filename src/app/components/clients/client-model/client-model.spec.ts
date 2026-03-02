import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientModel } from './client-model';

describe('ClientModel', () => {
  let component: ClientModel;
  let fixture: ComponentFixture<ClientModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientModel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientModel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
