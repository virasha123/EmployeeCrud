import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MatDialogModule,
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-notification-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  template: `
    <h2 class="title">Notifications</h2>

    <mat-dialog-content class="content">
      <ul class="notification-list" *ngIf="data && data.length > 0">
        <li *ngFor="let n of data" class="item">{{ n }}</li>
      </ul>

      <p *ngIf="!data || data.length === 0" class="empty">
        No notifications
      </p>
    </mat-dialog-content>

    <mat-dialog-actions align="end" class="actions">
      <button mat-button class="close-btn" (click)="close()">Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
  
    .title {
      font-size: 22px;
      font-weight: 600;
      margin-bottom: 15px;
      color: #333;
      text-align: center; 
    }

    .content {
      max-height: 300px;
      overflow-y: auto;
      padding-right: 5px;
    }

    .notification-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .item {
      background: #f5f7fa;
      padding: 12px 16px;
      margin-bottom: 10px;
      border-radius: 8px;
      box-shadow: 0px 1px 3px rgba(0,0,0,0.1);
      transition: 0.2s ease-in-out;
      font-size: 15px;
      cursor: default;
    }

    .item:hover {
      background: #e8eef5;
      transform: translateY(-2px);
    }

    .empty {
      text-align: center;
      font-size: 14px;
      color: #777;
      padding: 20px 0;
    }

    .actions {
      padding-top: 10px;
    }

    .close-btn {
      font-weight: 600;
    }
  `]
})
export class NotificationDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<NotificationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: string[]
  ) { }

  close() {
    this.dialogRef.close();
  }
}
