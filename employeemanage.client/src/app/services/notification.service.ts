import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications: string[] = [];

  getAll(): string[] {
    return this.notifications;
  }

  push(message: string) {
    this.notifications.push(message);
  }

  clear() {
    this.notifications = [];
  }
}
