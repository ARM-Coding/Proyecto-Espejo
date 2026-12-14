import { ChangeDetectorRef, Component, type OnInit } from '@angular/core';
import type { Tarea, TipoFiltro } from './interfaces/tarea.interface';
import { TaskManagerService } from './services/task-manager.service';
import {
  type NuevaTareaPayload,
  TaskFormComponent,
} from './components/task-form/task-form.component';
import { TaskFilterComponent } from './components/task-filter/task-filter.component';
import { TaskItemComponent } from './components/task-item/task-item.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskFormComponent, TaskFilterComponent, TaskItemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  tareasVisibles: Tarea[] = [];
  filtroActual: TipoFiltro = 'Todas';
  cargando = true;

  constructor(
    private readonly taskManager: TaskManagerService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    void this.inicializarApp();
  }

  onAgregarTarea(payload: NuevaTareaPayload): void {
    this.taskManager.agregarTarea(payload.titulo, payload.prioridad);
    this.sincronizarVista();
  }

  onCambiarEstado(id: number): void {
    this.taskManager.cambiarEstado(id);
    this.sincronizarVista();
  }

  onCambiarFiltro(filtro: TipoFiltro): void {
    this.taskManager.cambiarFiltro(filtro);
    this.sincronizarVista();
  }

  private async inicializarApp(): Promise<void> {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1500);
    });

    this.cargando = false;
    this.sincronizarVista();
    this.cdr.markForCheck();
  }

  private sincronizarVista(): void {
    this.tareasVisibles = this.taskManager.getTareas();
    this.filtroActual = this.taskManager.getFiltroActual();
  }
}