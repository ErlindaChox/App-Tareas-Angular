import { Component } from '@angular/core';
import { TaskList } from './tasks/task-list/task-list';
import { TaskForm } from './tasks/task-form/task-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskList, TaskForm],
  template: `
    <h1>Mi App de Tareas</h1>
    <app-task-form></app-task-form>
    <app-task-list></app-task-list>
  `
})
export class App {}