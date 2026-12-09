import { Routes } from '@angular/router';
import { StructuralDirectiveNgIf } from './components/structural-directive-ng-if/structural-directive-ng-if';
import { PageNotFound } from './components/page-not-found/page-not-found';

export const routes: Routes = [
    {
        path:'',
        redirectTo:"structural_directives_ngIf",
        pathMatch:'full'
    },
    {
        path:"structural_directives_ngIf",
        component:StructuralDirectiveNgIf
    },
    {
        path:"**",
        component:PageNotFound
    }
];
