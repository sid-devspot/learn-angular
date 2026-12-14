import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnTable } from './learn-table';

describe('LearnTable', () => {
  let component: LearnTable;
  let fixture: ComponentFixture<LearnTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
