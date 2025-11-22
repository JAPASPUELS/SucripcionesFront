import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubscriptionItemComponent } from './subscription-item';

describe('SubscriptionItem', () => {
  let component: SubscriptionItemComponent;
  let fixture: ComponentFixture<SubscriptionItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubscriptionItemComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
