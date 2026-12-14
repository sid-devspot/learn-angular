import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnToolbar } from './learn-toolbar';

describe('LearnToolbar', () => {
  let component: LearnToolbar;
  let fixture: ComponentFixture<LearnToolbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnToolbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnToolbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
