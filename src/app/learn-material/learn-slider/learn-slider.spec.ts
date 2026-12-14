import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnSlider } from './learn-slider';

describe('LearnSlider', () => {
  let component: LearnSlider;
  let fixture: ComponentFixture<LearnSlider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnSlider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnSlider);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
