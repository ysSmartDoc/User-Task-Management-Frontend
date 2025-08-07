import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { AuthService } from '../../core/auth';
import { Task } from '../../models/task';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboardComponent implements OnInit {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  currentUserName: string = '';
  filterStatus: string = '';
  filterDueDate: string = '';

  constructor(private taskService: TaskService, private authService: AuthService) { }

  ngOnInit(): void {
    // In a real application, you would get the logged-in user's name from the authentication service
    // For this mock, we'll assume John Doe is the logged-in user for the User role.
    this.authService.getUserRole().subscribe((role: string) => {
      if (role === 'User') {
        this.currentUserName = 'John Doe'; // Mock user for demonstration
      }
    });
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks.filter(task => task.assignee === this.currentUserName);
      this.applyFilters();
    });
  }

  updateTaskStatus(task: Task, newStatus: 'In Progress' | 'Completed'): void {
    const updatedTask = { ...task, status: newStatus };
    this.taskService.updateTask(updatedTask).subscribe(() => {
      this.loadTasks();
    });
  }

  applyFilters(): void {
    this.filteredTasks = this.tasks.filter(task => {
      const statusMatch = this.filterStatus ? task.status === this.filterStatus : true;
      const dueDateMatch = this.filterDueDate ? task.dueDate === this.filterDueDate : true;
      return statusMatch && dueDateMatch;
    });
  }
}
