import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnRadioRipple } from './learn-radio-ripple';

describe('LearnRadioRipple', () => {
  let component: LearnRadioRipple;
  let fixture: ComponentFixture<LearnRadioRipple>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnRadioRipple]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnRadioRipple);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
