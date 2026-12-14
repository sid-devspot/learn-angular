import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnTree } from './learn-tree';

describe('LearnTree', () => {
  let component: LearnTree;
  let fixture: ComponentFixture<LearnTree>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnTree]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnTree);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
