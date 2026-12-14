import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnPagination } from './learn-pagination';

describe('LearnPagination', () => {
  let component: LearnPagination;
  let fixture: ComponentFixture<LearnPagination>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnPagination]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnPagination);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
