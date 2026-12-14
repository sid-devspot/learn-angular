import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnFormField } from './learn-form-field';

describe('LearnFormField', () => {
  let component: LearnFormField;
  let fixture: ComponentFixture<LearnFormField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnFormField]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnFormField);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
