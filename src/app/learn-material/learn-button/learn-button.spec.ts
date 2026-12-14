import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnButton } from './learn-button';

describe('LearnButton', () => {
  let component: LearnButton;
  let fixture: ComponentFixture<LearnButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
