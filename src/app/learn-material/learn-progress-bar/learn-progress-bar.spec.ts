import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnProgressBar } from './learn-progress-bar';

describe('LearnProgressBar', () => {
  let component: LearnProgressBar;
  let fixture: ComponentFixture<LearnProgressBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnProgressBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnProgressBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
