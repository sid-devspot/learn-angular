import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnSideNav } from './learn-side-nav';

describe('LearnSideNav', () => {
  let component: LearnSideNav;
  let fixture: ComponentFixture<LearnSideNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnSideNav]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnSideNav);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
