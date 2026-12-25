import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptStatusPage } from './opt-status-page';

describe('OptStatusPage', () => {
  let component: OptStatusPage;
  let fixture: ComponentFixture<OptStatusPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OptStatusPage],
    }).compileComponents();

    fixture = TestBed.createComponent(OptStatusPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
