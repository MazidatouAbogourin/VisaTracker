import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NetworkingCrm } from './networking-crm';

describe('NetworkingCrm', () => {
  let component: NetworkingCrm;
  let fixture: ComponentFixture<NetworkingCrm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NetworkingCrm],
    }).compileComponents();

    fixture = TestBed.createComponent(NetworkingCrm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
