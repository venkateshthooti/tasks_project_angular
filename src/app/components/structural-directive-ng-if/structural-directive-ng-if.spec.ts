import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StructuralDirectiveNgIf } from './structural-directive-ng-if';

describe('StructuralDirectiveNgIf', () => {
  let component: StructuralDirectiveNgIf;
  let fixture: ComponentFixture<StructuralDirectiveNgIf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralDirectiveNgIf],
    }).compileComponents();

    fixture = TestBed.createComponent(StructuralDirectiveNgIf);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
