import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnCheckbox } from './learn-checkbox';

describe('LearnCheckbox', () => {
  let component: LearnCheckbox;
  let fixture: ComponentFixture<LearnCheckbox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnCheckbox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnCheckbox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
