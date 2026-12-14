import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnBottomSheet } from './learn-bottom-sheet';

describe('LearnBottomSheet', () => {
  let component: LearnBottomSheet;
  let fixture: ComponentFixture<LearnBottomSheet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnBottomSheet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnBottomSheet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
