import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from './api.service';

@Component({
  selector: 'app-status-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './status-list.html',
  styleUrls: ['./status-list.css']
})
export class StatusListComponent implements OnInit {
  statuses: any[] = [];
  selectedStatus: any = null;
  showEditPopup = false;
  showDeletePopup = false;
  statusForm: FormGroup;

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.statusForm = this.fb.group({
      statusID: [null],
      statusName: [''],
      status: [1]
    });
  }

  ngOnInit() {
    this.loadStatuses();
  }

  loadStatuses() {
    this.api.getStatuses().subscribe(res => this.statuses = res);
  }

  editStatus(status: any) {
    this.selectedStatus = { ...status };
    this.statusForm.patchValue(this.selectedStatus);
    this.showEditPopup = true;
  }

  addStatus() {
    this.selectedStatus = null;
    this.statusForm.reset({ status: 1 });
    this.showEditPopup = true;
  }

  saveStatus() {
    if (this.statusForm.invalid) return;
    const val = this.statusForm.value;
    if (val.statusID) {
      this.api.updateStatus(val.statusID, val).subscribe(() => {
        this.loadStatuses();
        this.showEditPopup = false;
      });
    } else {
      this.api.addStatus(val).subscribe(() => {
        this.loadStatuses();
        this.showEditPopup = false;
      });
    }
  }

  deleteStatus(status: any) {
    this.selectedStatus = status;
    this.showDeletePopup = true;
  }

  confirmDelete() {
    this.api.deleteStatus(this.selectedStatus.statusID).subscribe(() => {
      this.loadStatuses();
      this.showDeletePopup = false;
    });
  }

  closePopup() {
    this.showEditPopup = false;
    this.showDeletePopup = false;
    this.selectedStatus = null;
  }
}
