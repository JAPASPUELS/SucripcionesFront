import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayHistory } from './pay-history';

describe('PayHistory', () => {
  let component: PayHistory;
  let fixture: ComponentFixture<PayHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayHistory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
