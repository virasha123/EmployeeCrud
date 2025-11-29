import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { NotificationDialogComponent } from '../notification-dialog/notification-dialog.component';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatBadgeModule,
    MatButtonModule,
    MatDialogModule
  ],
  template: `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <h1>Employee Management</h1>
        <button mat-icon-button [matBadge]="notifications.length" matBadgeColor="warn" (click)="showNotifications()">
          <mat-icon>notifications</mat-icon>
        </button>
      </header>

      <div class="dashboard-actions">
        <button mat-raised-button color="primary" (click)="goToList()">View Employees</button>
        <button mat-raised-button color="accent" (click)="goToAdd()">Add Employee</button>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      max-width: 900px;
      margin: 50px auto;
      padding: 20px;
      text-align: center;
      font-family: Arial, sans-serif;

          /* Background image */
    background-image: url('/assets/images/Picture1.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    border-radius: 12px;
    color:yellow;
    min-height: 500px;
    }

    .dashboard-actions {
  margin-top: 200px;
}

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
      border-bottom: 1px solid #ccc;
      padding-bottom: 10px;
    }

    .dashboard-header h1 {
      margin: 0;
      font-size: 28px;
      color: #333;
    }

    .dashboard-actions button {
      
      margin: 10px;
      padding: 12px 30px;
      font-size: 16px;
    }
  `]
})
export class DashboardComponent {
  constructor(
    private router: Router,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) { }

  get notifications() { return this.notificationService.getAll(); }

  showNotifications() {
    this.dialog.open(NotificationDialogComponent, {
      data: this.notificationService.getAll()
    });
    this.notificationService.clear();
  }

  goToList() { this.router.navigate(['/employees']); }
  goToAdd() { this.router.navigate(['/employees/add']); }
}
