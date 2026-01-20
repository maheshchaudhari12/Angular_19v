import { Routes } from '@angular/router';
import { Header } from './Components/header/header';
import { DataBinding } from './Components/data-binding/data-binding';
import { NgClassComponent } from './Components/ng-class-component/ng-class-component';
import { NgIF } from './Components/ng-if/ng-if';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dataBinding',
        pathMatch: 'full'
    },
    {
        path: 'header',
        component: Header
    },
    {
        path: 'dataBinding',
        component: DataBinding
    },
    {
        path: 'NgClassComponent',
        component: NgClassComponent
    },
    {
        path: 'ngIF',
        component: NgIF
    }
];
