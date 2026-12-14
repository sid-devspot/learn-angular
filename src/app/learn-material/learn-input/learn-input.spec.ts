import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnInput } from './learn-input';

describe('LearnInput', () => {
  let component: LearnInput;
  let fixture: ComponentFixture<LearnInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
