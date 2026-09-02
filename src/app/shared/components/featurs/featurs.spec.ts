import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Featurs } from './featurs';

describe('Featurs', () => {
  let component: Featurs;
  let fixture: ComponentFixture<Featurs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Featurs],
    }).compileComponents();

    fixture = TestBed.createComponent(Featurs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
