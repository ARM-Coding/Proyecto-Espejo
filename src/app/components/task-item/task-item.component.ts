import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { Tarea } from '../../interfaces/tarea.interface';

@Component({
  selector: 'app-task-item',
  standalone: true,
  templateUrl: './task-item.component.html',
})
export class TaskItemComponent {
  @Input({ required: true }) tarea!: Tarea;
  @Output() estadoCambiado = new EventEmitter<number>();

  onToggle(): void {
    this.estadoCambiado.emit(this.tarea.id);
  }
}