import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { UserEditComponent } from './user-edit.component';
import { ApiService } from './api.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UserEditComponent],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];
  searchForm: FormGroup;
  selectedUser: any = null;
  showEditPopup = false;
  showDeletePopup = false;

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.searchForm = this.fb.group({ search: [''] });
  }

  ngOnInit() {
    this.loadUsers();
    this.searchForm.get('search')?.valueChanges.subscribe(val => {
      this.filterUsers(val);
    });
  }

  loadUsers() {
    this.api.getUsers().subscribe(res => {
      this.users = res;
      this.filteredUsers = res;
    });
  }

  filterUsers(query: string) {
    if (!query) {
      this.filteredUsers = this.users;
      return;
    }
    this.filteredUsers = this.users.filter(u =>
      (u.firstName + ' ' + u.lastName).toLowerCase().includes(query.toLowerCase())
    );
  }

  editUser(user: any) {
    this.selectedUser = { ...user };
    this.showEditPopup = true;
  }

  deleteUser(user: any) {
    this.selectedUser = user;
    this.showDeletePopup = true;
  }

  confirmDelete() {
    this.api.deleteUser(this.selectedUser.userID).subscribe(() => {
      this.loadUsers();
      this.showDeletePopup = false;
    });
  }

  closePopup() {
    this.showEditPopup = false;
    this.showDeletePopup = false;
    this.selectedUser = null;
  }

  saveUser(updatedUser: any) {
    this.api.updateUser(updatedUser.userID, updatedUser).subscribe(() => {
      this.loadUsers();
      this.closePopup();
    });
  }
}
