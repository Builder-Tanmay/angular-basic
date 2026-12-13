import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TodoItem {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-signal',
  imports: [FormsModule],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.css'
})
export class SignalComponent {
  readonly todos = signal<TodoItem[]>([]);
  readonly remainingCount = computed(() => this.todos().filter(todo => !todo.completed).length);
  readonly completedCount = computed(() => this.todos().filter(todo => todo.completed).length);

  private nextTodoId = 0;

  addTodo(input: HTMLInputElement): void {
    const title = input.value.trim();
    if (!title) return;

    this.todos.update(todos => [
      ...todos,
      { id: this.nextTodoId++, title, completed: false }
    ]);
    input.value = '';
  }

  toggleTodo(id: number): void {
    this.todos.update(todos =>
      todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
    );
  }

  removeTodo(id: number): void {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
  }
}
