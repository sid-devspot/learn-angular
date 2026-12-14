import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnGridList } from './learn-grid-list';

describe('LearnGridList', () => {
  let component: LearnGridList;
  let fixture: ComponentFixture<LearnGridList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnGridList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnGridList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
