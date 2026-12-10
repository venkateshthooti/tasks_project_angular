import { Routes } from '@angular/router';
import { StructuralDirectiveNgIf } from './components/structural-directive-ng-if/structural-directive-ng-if';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { NgForStructuralDirective } from './components/ng-for-structural-directive/ng-for-structural-directive';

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
        path:"**",
        component:PageNotFound
    }
];
