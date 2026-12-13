import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgClassAttributeDirective } from './ng-class-attribute-directive';

describe('NgClassAttributeDirective', () => {
  let component: NgClassAttributeDirective;
  let fixture: ComponentFixture<NgClassAttributeDirective>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgClassAttributeDirective],
    }).compileComponents();

    fixture = TestBed.createComponent(NgClassAttributeDirective);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
