import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpansionPannel } from './expansion-pannel';

describe('ExpansionPannel', () => {
  let component: ExpansionPannel;
  let fixture: ComponentFixture<ExpansionPannel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExpansionPannel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpansionPannel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
