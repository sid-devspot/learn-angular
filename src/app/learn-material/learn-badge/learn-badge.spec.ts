import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnBadge } from './learn-badge';

describe('LearnBadge', () => {
  let component: LearnBadge;
  let fixture: ComponentFixture<LearnBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnBadge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnBadge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
