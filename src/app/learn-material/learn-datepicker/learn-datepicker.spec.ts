import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnDatepicker } from './learn-datepicker';

describe('LearnDatepicker', () => {
  let component: LearnDatepicker;
  let fixture: ComponentFixture<LearnDatepicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnDatepicker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnDatepicker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
