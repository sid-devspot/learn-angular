import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnStepper } from './learn-stepper';

describe('LearnStepper', () => {
  let component: LearnStepper;
  let fixture: ComponentFixture<LearnStepper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnStepper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnStepper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
