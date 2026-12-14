import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnSortHeader } from './learn-sort-header';

describe('LearnSortHeader', () => {
  let component: LearnSortHeader;
  let fixture: ComponentFixture<LearnSortHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnSortHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnSortHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
