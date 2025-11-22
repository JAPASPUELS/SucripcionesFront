import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Suscriptions } from './suscriptions';

describe('Suscriptions', () => {
  let component: Suscriptions;
  let fixture: ComponentFixture<Suscriptions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Suscriptions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Suscriptions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
