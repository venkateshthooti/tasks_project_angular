import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormCreateCustomer } from './reactive-form-create-customer';

describe('ReactiveFormCreateCustomer', () => {
  let component: ReactiveFormCreateCustomer;
  let fixture: ComponentFixture<ReactiveFormCreateCustomer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormCreateCustomer],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveFormCreateCustomer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
