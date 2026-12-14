import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnCard } from './learn-card';

describe('LearnCard', () => {
  let component: LearnCard;
  let fixture: ComponentFixture<LearnCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
