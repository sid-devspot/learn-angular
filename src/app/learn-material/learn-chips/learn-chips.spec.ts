import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnChips } from './learn-chips';

describe('LearnChips', () => {
  let component: LearnChips;
  let fixture: ComponentFixture<LearnChips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnChips]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnChips);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
