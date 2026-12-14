import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnSelect } from './learn-select';

describe('LearnSelect', () => {
  let component: LearnSelect;
  let fixture: ComponentFixture<LearnSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnSelect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnSelect);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
