import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeeService } from '../../services/employee.service';
import { NotificationService } from '../../services/notification.service';
import { Employee } from '../../models/employee.model';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-employee-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatSnackBarModule, FormsModule],
  styleUrls: ['./employee-form.component.css'],
  template: `
  <div class="container">
    <h2>{{ editMode ? 'Edit Employee' : 'Add Employee' }}</h2>
    <form [formGroup]="form" (ngSubmit)="save()">
      <div>
        <label>Name:</label>
        <input formControlName="name" (keypress)="allowLetters($event)" />
        <div *ngIf="form.controls['name'].touched && form.controls['name'].invalid" style="color:red;">
          Name is required and cannot contain numbers.
        </div>
      </div>
      <div>
        <label>Position:</label>
        <input formControlName="position" />
        <div *ngIf="form.controls['position'].touched && form.controls['position'].invalid" style="color:red;">
          Position is required.
        </div>
      </div>
      <div>
        <label>Department:</label>
        <input formControlName="department" />
        <div *ngIf="form.controls['department'].touched && form.controls['department'].invalid" style="color:red;">
          Department is required.
        </div>
      </div>
      <div>
        <label>Salary:</label>
        <input type="text" formControlName="salary" (keypress)="allowNumbers($event)" />
        <div *ngIf="form.controls['salary'].touched && form.controls['salary'].invalid" style="color:red;">
          Salary is required and must be a positive number.
        </div>
      </div>
      <button type="submit" [disabled]="form.invalid">{{ editMode ? 'Update' : 'Create' }}</button>
      <button type="button" (click)="cancel()">Cancel</button>
    </form>
  </div>
  `
})
export class EmployeeFormComponent implements OnInit {
  form!: FormGroup;
  editMode = false;
  employeeId?: number;

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
    private notification: NotificationService
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      position: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      department: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      salary: ['', [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]{1,2})?$')]]
    });

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.editMode = true;
        this.employeeId = +id;
        this.service.getById(this.employeeId).subscribe({
          next: emp => this.form.patchValue(emp),
          error: () => this.notification.push('Failed to load employee')
        });
      }
    });
  }

  save() {
    if (this.form.invalid) return;
    const model: Employee = {
      ...this.form.value,
      salary: +this.form.value.salary
    };

    if (this.editMode && this.employeeId) {
      model.id = this.employeeId;
      this.service.update(this.employeeId, model).subscribe({
        next: () => {
          this.notification.push(`Employee "${model.name}" updated successfully`);
          this.router.navigate(['/employees']);
        },
        error: () => this.notification.push('Update failed')
      });
    } else {
      this.service.create(model).subscribe({
        next: () => {
          this.notification.push(`Employee "${model.name}" created successfully`);
          this.router.navigate(['/employees']);
        },
        error: () => this.notification.push('Create failed')
      });
    }
  }

  cancel() {
    this.router.navigate(['/employees']);
  }

  allowLetters(event: KeyboardEvent) {
    const char = event.key;
    if (!/^[a-zA-Z ]$/.test(char)) event.preventDefault();
  }

  allowNumbers(event: KeyboardEvent) {
    const char = event.key;
    if (!/^[0-9.]$/.test(char)) event.preventDefault();
  }
}
