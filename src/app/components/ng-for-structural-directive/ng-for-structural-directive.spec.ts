import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgForStructuralDirective } from './ng-for-structural-directive';

describe('NgForStructuralDirective', () => {
  let component: NgForStructuralDirective;
  let fixture: ComponentFixture<NgForStructuralDirective>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgForStructuralDirective],
    }).compileComponents();

    fixture = TestBed.createComponent(NgForStructuralDirective);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
