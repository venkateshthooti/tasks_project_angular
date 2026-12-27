import { Routes } from '@angular/router';
import { StructuralDirectiveNgIf } from './components/structural-directive-ng-if/structural-directive-ng-if';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { NgForStructuralDirective } from './components/ng-for-structural-directive/ng-for-structural-directive';
import { NgClassAttributeDirective } from './components/ng-class-attribute-directive/ng-class-attribute-directive';
import { NgStyleAttributeDirective } from './components/ng-style-attribute-directive/ng-style-attribute-directive';
import { TemplateForm } from './components/template-form/template-form';
import { TemplateCreateCustomer } from './components/template-create-customer/template-create-customer';
import { ReactiveForm } from './components/reactive-form/reactive-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'ngIf',
    pathMatch: 'full',
  },
  {
    path: 'ngIf',
    component: StructuralDirectiveNgIf,
  },
  {
    path: 'ngFor',
    component: NgForStructuralDirective,
  },
  {
    path: 'ngClass',
    component: NgClassAttributeDirective,
  },
  {
    path: 'ngStyle',
    component: NgStyleAttributeDirective,
  },
  {
    path: 'template-form',
    component: TemplateForm,
  },
  {
    path: 'template-create-customer',
    component: TemplateCreateCustomer,
  },
  {
    path: 'reactive-form',
    component: ReactiveForm,
  },

  {
    path: '**',
    component: PageNotFound,
  },
];
