import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgStyleAttributeDirective } from './ng-style-attribute-directive';

describe('NgStyleAttributeDirective', () => {
  let component: NgStyleAttributeDirective;
  let fixture: ComponentFixture<NgStyleAttributeDirective>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgStyleAttributeDirective],
    }).compileComponents();

    fixture = TestBed.createComponent(NgStyleAttributeDirective);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
