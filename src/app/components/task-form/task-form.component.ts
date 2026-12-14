import { Component, EventEmitter, Output } from '@angular/core';
import type { Prioridad } from '../../interfaces/tarea.interface';

export interface NuevaTareaPayload {
  titulo: string;
  prioridad: Prioridad;
}

@Component({
  selector: 'app-task-form',
  standalone: true,
  templateUrl: './task-form.component.html',
})
export class TaskFormComponent {
  @Output() tareaCreada = new EventEmitter<NuevaTareaPayload>();

  readonly prioridades: readonly Prioridad[] = ['Alta', 'Media', 'Baja'];

  titulo = '';
  prioridad: Prioridad = 'Media';

  onTituloInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.titulo = input.value;
  }

  onPrioridadChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const valor = select.value;

    if (valor === 'Alta' || valor === 'Media' || valor === 'Baja') {
      this.prioridad = valor;
    }
  }

  onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const tituloLimpio = this.titulo.trim();

    if (tituloLimpio === '') {
      return;
    }

    this.tareaCreada.emit({
      titulo: tituloLimpio,
      prioridad: this.prioridad,
    });

    this.titulo = '';
    this.prioridad = 'Media';
  }
}