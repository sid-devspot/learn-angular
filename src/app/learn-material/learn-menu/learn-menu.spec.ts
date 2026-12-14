import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnMenu } from './learn-menu';

describe('LearnMenu', () => {
  let component: LearnMenu;
  let fixture: ComponentFixture<LearnMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
