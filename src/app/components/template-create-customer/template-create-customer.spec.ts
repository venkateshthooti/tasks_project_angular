import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplateCreateCustomer } from './template-create-customer';

describe('TemplateCreateCustomer', () => {
  let component: TemplateCreateCustomer;
  let fixture: ComponentFixture<TemplateCreateCustomer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateCreateCustomer],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateCreateCustomer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
