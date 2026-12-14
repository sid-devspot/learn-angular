import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnProgressSpinner } from './learn-progress-spinner';

describe('LearnProgressSpinner', () => {
  let component: LearnProgressSpinner;
  let fixture: ComponentFixture<LearnProgressSpinner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnProgressSpinner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnProgressSpinner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
