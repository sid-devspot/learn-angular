import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnTabs } from './learn-tabs';

describe('LearnTabs', () => {
  let component: LearnTabs;
  let fixture: ComponentFixture<LearnTabs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnTabs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnTabs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
