import { Component, OnInit } from '@angular/core';
import { User } from '../../core/services/user';
import { CommonModule } from '@angular/common';
import { ErrorLoggingService } from '../../core/services/error-logging.service';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit{

  users: any[] = [];

  constructor(private userService: User, private errorLogging: ErrorLoggingService) {}  

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        if (Array.isArray(data)) {
          this.users = data;
          // Simulate a frontend error for testing
          throw new Error('Test frontend error');
        } else {
          const errorMsg = 'API returned invalid data format: expected array, got ' + typeof data;
          this.errorLogging.logError(errorMsg, 'User List Component - Data Validation');
        }
      },
      error: (err) => {
        this.errorLogging.logError(err, 'User List Component - API Call');
      }
    })
  }

}
