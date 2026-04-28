import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { TaskService } from '../../task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  fb = inject(FormBuilder);
  taskService = inject(TaskService);

  taskForm = this.fb.group({
    title: [''],
    description: ['']
  });

  onSubmit() {
    this.taskService.createTask(this.taskForm.value).subscribe();
    this.taskForm.reset();
  }
}
