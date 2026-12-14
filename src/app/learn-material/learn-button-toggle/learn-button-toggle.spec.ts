import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnButtonToggle } from './learn-button-toggle';

describe('LearnButtonToggle', () => {
  let component: LearnButtonToggle;
  let fixture: ComponentFixture<LearnButtonToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnButtonToggle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnButtonToggle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
