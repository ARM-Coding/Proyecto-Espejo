import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { TipoFiltro } from '../../interfaces/tarea.interface';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  templateUrl: './task-filter.component.html',
})
export class TaskFilterComponent {
  @Input() filtroActual: TipoFiltro = 'Todas';
  @Output() filtroCambiado = new EventEmitter<TipoFiltro>();

  readonly filtros: readonly TipoFiltro[] = ['Todas', 'Pendientes', 'Completadas'];

  seleccionarFiltro(filtro: TipoFiltro): void {
    this.filtroCambiado.emit(filtro);
  }
}