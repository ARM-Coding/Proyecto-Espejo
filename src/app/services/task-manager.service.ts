import { Injectable } from '@angular/core';
import type { Prioridad, Tarea, TipoFiltro } from '../interfaces/tarea.interface';

const STORAGE_KEY = 'devtask-tareas';

const TAREAS_INICIALES: readonly Tarea[] = [
  { id: 1, titulo: 'Aprender la sintaxis de ES6', prioridad: 'Alta', completada: true },
  { id: 2, titulo: 'Dominar la asincronía y Fetch', prioridad: 'Media', completada: false },
  { id: 3, titulo: 'Migrar el proyecto a Angular', prioridad: 'Baja', completada: false },
];

@Injectable({
  providedIn: 'root',
})
export class TaskManagerService {
  private tareas: Tarea[] = [];
  private filtroActual: TipoFiltro = 'Todas';

  constructor() {
    this.recuperarTareas();
  }

  public getTareas(): Tarea[] {
    switch (this.filtroActual) {
      case 'Todas':
        return [...this.tareas];
      case 'Pendientes':
        return this.tareas.filter((tarea) => !tarea.completada);
      case 'Completadas':
        return this.tareas.filter((tarea) => tarea.completada);
    }
  }

  public getFiltroActual(): TipoFiltro {
    return this.filtroActual;
  }

  public agregarTarea(titulo: string, prioridad: Prioridad): void {
    const tituloLimpio = titulo.trim();

    if (tituloLimpio === '') {
      return;
    }

    if (prioridad !== 'Alta' && prioridad !== 'Media' && prioridad !== 'Baja') {
      return;
    }

    const maxId = this.tareas.reduce(
      (max, tarea) => (tarea.id > max ? tarea.id : max),
      0
    );

    const nuevaTarea: Tarea = {
      id: Math.max(Date.now(), maxId + 1),
      titulo: tituloLimpio,
      prioridad,
      completada: false,
    };

    this.tareas = [...this.tareas, nuevaTarea];
    this.guardarTareas();
  }

  public cambiarEstado(id: number): void {
    this.tareas = this.tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    );
    this.guardarTareas();
  }

  public cambiarFiltro(filtro: TipoFiltro): void {
    if (filtro === 'Todas' || filtro === 'Pendientes' || filtro === 'Completadas') {
      this.filtroActual = filtro;
    }
  }

  private recuperarTareas(): void {
    if (typeof localStorage !== 'undefined') {
      const datosGuardados = localStorage.getItem(STORAGE_KEY);

      if (datosGuardados !== null) {
        try {
          const parsed: unknown = JSON.parse(datosGuardados);
          if (Array.isArray(parsed)) {
            this.tareas = parsed as Tarea[];
            return;
          }
        } catch {
          // Si los datos no se pueden leer, se cargan las tareas iniciales.
        }
      }
    }

    this.tareas = TAREAS_INICIALES.map((tarea) => ({ ...tarea }));
    this.guardarTareas();
  }

  private guardarTareas(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tareas));
  }
}