import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnTooltip } from './learn-tooltip';

describe('LearnTooltip', () => {
  let component: LearnTooltip;
  let fixture: ComponentFixture<LearnTooltip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnTooltip]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnTooltip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
