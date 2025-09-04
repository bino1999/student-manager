import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from './api.service';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './role-list.html',
  styleUrls: ['./role-list.css']
})
export class RoleListComponent implements OnInit {
  roles: any[] = [];
  selectedRole: any = null;
  showEditPopup = false;
  showDeletePopup = false;
  roleForm: FormGroup;

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.roleForm = this.fb.group({
      roleID: [null],
      roleName: [''],
      status: [1]
    });
  }

  ngOnInit() {
    this.loadRoles();
  }

  loadRoles() {
    this.api.getRoles().subscribe(res => this.roles = res);
  }

  editRole(role: any) {
    this.selectedRole = { ...role };
    this.roleForm.patchValue(this.selectedRole);
    this.showEditPopup = true;
  }

  addRole() {
    this.selectedRole = null;
    this.roleForm.reset({ status: 1 });
    this.showEditPopup = true;
  }

  saveRole() {
    if (this.roleForm.invalid) return;
    const val = this.roleForm.value;
    if (val.roleID) {
      this.api.updateRole(val.roleID, val).subscribe(() => {
        this.loadRoles();
        this.showEditPopup = false;
      });
    } else {
      this.api.addRole(val).subscribe(() => {
        this.loadRoles();
        this.showEditPopup = false;
      });
    }
  }

  deleteRole(role: any) {
    this.selectedRole = role;
    this.showDeletePopup = true;
  }

  confirmDelete() {
    this.api.deleteRole(this.selectedRole.roleID).subscribe(() => {
      this.loadRoles();
      this.showDeletePopup = false;
    });
  }

  closePopup() {
    this.showEditPopup = false;
    this.showDeletePopup = false;
    this.selectedRole = null;
  }
}
