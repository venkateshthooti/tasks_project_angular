import { Routes } from '@angular/router';
import { StructuralDirectiveNgIf } from './components/structural-directive-ng-if/structural-directive-ng-if';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { NgForStructuralDirective } from './components/ng-for-structural-directive/ng-for-structural-directive';
import { NgClassAttributeDirective } from './components/ng-class-attribute-directive/ng-class-attribute-directive';
import { NgStyleAttributeDirective } from './components/ng-style-attribute-directive/ng-style-attribute-directive';

export const routes: Routes = [
    {
        path:'',
        redirectTo:"ngIf",
        pathMatch:'full'
    },
    {
        path:"ngIf",
        component:StructuralDirectiveNgIf
    },
    {
        path:"ngFor",
        component:NgForStructuralDirective
    },
      {
        path:"ngClass",
        component:NgClassAttributeDirective
    },
       {
        path:"ngStyle",
        component:NgStyleAttributeDirective
    },


    {
        path:"**",
        component:PageNotFound
    }
];
