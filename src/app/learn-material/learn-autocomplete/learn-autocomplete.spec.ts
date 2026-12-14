import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnAutocomplete } from './learn-autocomplete';

describe('LearnAutocomplete', () => {
  let component: LearnAutocomplete;
  let fixture: ComponentFixture<LearnAutocomplete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnAutocomplete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnAutocomplete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
