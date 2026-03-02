import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyTemplatesModel } from './my-templates-model';

describe('MyTemplatesModel', () => {
  let component: MyTemplatesModel;
  let fixture: ComponentFixture<MyTemplatesModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyTemplatesModel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyTemplatesModel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
