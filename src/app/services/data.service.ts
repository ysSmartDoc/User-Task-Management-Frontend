import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({
  providedIn: 'root',
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'User' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Admin' },
    ];

    const tasks = [
      { id: 1, title: 'Develop login page', description: 'Implement the login UI and authentication logic.', assignee: 'John Doe', dueDate: '2025-07-10', status: 'In Progress' },
      { id: 2, title: 'Design user dashboard', description: 'Create the layout and components for the user dashboard.', assignee: 'John Doe', dueDate: '2025-07-15', status: 'Pending' },
      { id: 3, title: 'Set up admin panel', description: 'Configure the admin interface for user and task management.', assignee: 'Jane Smith', dueDate: '2025-07-05', status: 'Completed' },
    ];
    return { users, tasks };
  }
}
