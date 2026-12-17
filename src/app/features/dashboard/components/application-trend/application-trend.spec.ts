import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplicationTrend } from './application-trend';

describe('ApplicationTrend', () => {
  let component: ApplicationTrend;
  let fixture: ComponentFixture<ApplicationTrend>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplicationTrend],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplicationTrend);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
