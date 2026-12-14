import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnSnackbar } from './learn-snackbar';

describe('LearnSnackbar', () => {
  let component: LearnSnackbar;
  let fixture: ComponentFixture<LearnSnackbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnSnackbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnSnackbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
