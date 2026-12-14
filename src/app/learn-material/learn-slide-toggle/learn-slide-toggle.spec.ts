import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnSlideToggle } from './learn-slide-toggle';

describe('LearnSlideToggle', () => {
  let component: LearnSlideToggle;
  let fixture: ComponentFixture<LearnSlideToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnSlideToggle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnSlideToggle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
