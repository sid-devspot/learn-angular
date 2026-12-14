import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnDialog } from './learn-dialog';

describe('LearnDialog', () => {
  let component: LearnDialog;
  let fixture: ComponentFixture<LearnDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
