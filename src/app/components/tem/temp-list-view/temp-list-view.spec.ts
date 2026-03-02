import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TempListView } from './temp-list-view';

describe('TempListView', () => {
  let component: TempListView;
  let fixture: ComponentFixture<TempListView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TempListView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TempListView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
