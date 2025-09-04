import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

import { App } from './app';
import { LoginComponent } from './login.component';
import { UserListComponent } from './user-list.component';
import { UserEditComponent } from './user-edit.component';
import { RoleListComponent } from './role-list.component';
import { StatusListComponent } from './status-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'users', component: UserListComponent },
  { path: 'roles', component: RoleListComponent },
  { path: 'statuses', component: StatusListComponent },
];

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    CommonModule,
    App,
    LoginComponent,
    UserListComponent,
    UserEditComponent,
    RoleListComponent,
    StatusListComponent
  ],
  bootstrap: [App]
})
export class AppModule {}
