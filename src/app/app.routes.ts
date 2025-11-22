import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Suscriptions } from './pages/suscriptions/suscriptions';
import { PayHistory } from './pages/pay-history/pay-history';

export const routes: Routes = [
    { path: 'home', component : Home},
    { path: 'suscriptions', component : Suscriptions},
    { path: 'pay-history', component : PayHistory},
    { path: '**', redirectTo: 'home'},
    { path: '', redirectTo: 'home', pathMatch: 'full' },
];
