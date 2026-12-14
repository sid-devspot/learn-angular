import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnRadioButton } from './learn-radio-button';

describe('LearnRadioButton', () => {
  let component: LearnRadioButton;
  let fixture: ComponentFixture<LearnRadioButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnRadioButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnRadioButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
