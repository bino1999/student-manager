import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { UserListComponent } from './user-list.component';
import { RoleListComponent } from './role-list.component';
import { StatusListComponent } from './status-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'users', component: UserListComponent },
  { path: 'roles', component: RoleListComponent },
  { path: 'statuses', component: StatusListComponent },
];
