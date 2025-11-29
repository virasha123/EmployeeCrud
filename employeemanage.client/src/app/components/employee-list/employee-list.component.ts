import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeeService } from '../../services/employee.service';
import { NotificationService } from '../../services/notification.service';
import { Employee } from '../../models/employee.model';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';


@Component({
  standalone: true,
  selector: 'app-employee-list',
  imports: [CommonModule, RouterModule, MatSnackBarModule, MatButtonModule, FormsModule],
  styleUrls: ['./employee-list.component.css'],
  template: `
<div class="container">
  
  <button mat-raised-button color="accent" (click)="goBack()" style="margin-bottom: 12px;">
    Back to Dashboard
  </button>
  <h2>Employee List</h2>

  <!-- Search Bar -->
  <input 
    type="text"
    placeholder="Search by name..."
    [(ngModel)]="searchText"
    (input)="filterEmployees()"
    style="padding:6px; margin-bottom:12px; width: 200px;"
  />

  <button (click)="goToAdd()" mat-raised-button color="primary" style="margin-left:12px;">
    Add Employee
  </button>

  <!-- Table -->
  <table border="1" cellpadding="8" cellspacing="0" style="margin-top:12px;">
    <thead>
      <tr>
        <th>Name</th>
        <th>Position</th>
        <th>Department</th>
        <th>Salary</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
      <tr *ngFor="let e of paginatedEmployees">
        <td>{{ e.name }}</td>
        <td>{{ e.position }}</td>
        <td>{{ e.department }}</td>
        <td>{{ e.salary }}</td>
        <td>
          <button mat-button color="accent" (click)="edit(e)">Edit</button>
          <button mat-button color="warn" (click)="remove(e)">Delete</button>
        </td>
      </tr>
    </tbody>
  </table>

  <!-- Pagination Buttons -->
  <div style="margin-top:12px;">
    <button mat-button (click)="prevPage()" [disabled]="pageIndex === 1">Previous</button>
    <span>Page {{ pageIndex }} / {{ totalPages }}</span>
    <button mat-button (click)="nextPage()" [disabled]="pageIndex === totalPages">Next</button>
  </div>
</div>
`

})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  paginatedEmployees: Employee[] = [];

  searchText: string = "";

  pageIndex: number = 1;
  pageSize: number = 5;
  totalPages: number = 1;

  constructor(
    private service: EmployeeService,
    public router: Router, 
    private notification: NotificationService
  ) { }

  ngOnInit(): void {
    this.load();
  }
  goBack() {
    this.router.navigate(['/dashboard']);
  }


  load() {
    this.service.getAll().subscribe({
      next: data => {
        this.employees = data;
        this.filteredEmployees = data;
        this.updatePagination();
      },
      error: () => this.notification.push('Failed to load employees')
    });
  }

  goToAdd() {
    this.router.navigate(['/employees/add']);
  }

  edit(e: Employee | undefined) {
    if (e?.id) this.router.navigate(['/employees/edit', e.id]);
  }

  remove(e: Employee | undefined) {
    if (!e?.id) return;
    if (confirm(`Delete ${e.name}?`)) {
      this.service.delete(e.id).subscribe({
        next: () => {
          this.load();
          this.notification.push(`Employee "${e.name}" deleted successfully`);
        },
        error: () => this.notification.push('Delete failed')
      });
    }
  }

  //search
  filterEmployees() {
    const text = this.searchText.toLowerCase();

    this.filteredEmployees = this.employees.filter(e =>
      e.name.toLowerCase().includes(text)
    );

    this.pageIndex = 1;
    this.updatePagination();
  }

  // pagination logic
  updatePagination() {
    this.totalPages = Math.ceil(this.filteredEmployees.length / this.pageSize);
    const start = (this.pageIndex - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedEmployees = this.filteredEmployees.slice(start, end);
  }

  nextPage() {
    if (this.pageIndex < this.totalPages) {
      this.pageIndex++;
      this.updatePagination();
    }
  }

  prevPage() {
    if (this.pageIndex > 1) {
      this.pageIndex--;
      this.updatePagination();
    }
  }
}
