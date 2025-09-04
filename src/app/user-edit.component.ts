import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from './api.service';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-edit.html',
  styleUrls: ['./user-edit.css']
})
export class UserEditComponent implements OnInit {
  @Input() user: any = {};
  @Output() save = new EventEmitter<any>();
  @Output() close = new EventEmitter<void>();

  userForm: FormGroup;
  roles: any[] = [];
  statuses: any[] = [];

  constructor(private fb: FormBuilder, private api: ApiService) {
    this.userForm = this.fb.group({
      userID: [null],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', this.isNewUser() ? Validators.required : Validators.nullValidator],
      dateofBirth: ['', Validators.required],
      roleType: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.api.getRoles().subscribe(res => this.roles = res);
    this.api.getStatuses().subscribe(res => this.statuses = res);
    if (this.user && this.user.userID) {
      this.userForm.patchValue(this.user);
    }
  }

  isNewUser() {
    return !this.user || !this.user.userID;
  }

  submit() {
    if (this.userForm.invalid) return;
    const formValue = this.userForm.value;
    if (!formValue.userID) delete formValue.userID;
    this.save.emit(formValue);
  }
}
