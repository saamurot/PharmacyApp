import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { OrdersComponent } from './orders/orders';
import { OrderDetailsComponent } from './order-details/order-details';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'order/:id', component: OrderDetailsComponent }
];
