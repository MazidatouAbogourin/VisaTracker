import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptProfileModal } from './opt-profile-modal';

describe('OptProfileModal', () => {
  let component: OptProfileModal;
  let fixture: ComponentFixture<OptProfileModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OptProfileModal],
    }).compileComponents();

    fixture = TestBed.createComponent(OptProfileModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
