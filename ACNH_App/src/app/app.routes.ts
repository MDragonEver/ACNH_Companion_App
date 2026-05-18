import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { Register } from './register/register';
import { Login } from './login/login';
import { Itemlist } from './items/components/itemlist/itemlist';

export const routes: Routes = [
    { path: '', component: HomePage },
    { path: 'register', component: Register },
    { path: 'login', component: Login },
    { path: 'list', component: Itemlist }
];
