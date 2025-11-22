import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubscriptionItem } from './subscription-item';

describe('SubscriptionItem', () => {
  let component: SubscriptionItem;
  let fixture: ComponentFixture<SubscriptionItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubscriptionItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
