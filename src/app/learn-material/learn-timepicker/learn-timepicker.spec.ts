import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnTimepicker } from './learn-timepicker';

describe('LearnTimepicker', () => {
  let component: LearnTimepicker;
  let fixture: ComponentFixture<LearnTimepicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnTimepicker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnTimepicker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
