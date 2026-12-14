export type Prioridad = 'Alta' | 'Media' | 'Baja';

export type TipoFiltro = 'Todas' | 'Pendientes' | 'Completadas';

export interface Tarea {
  id: number;
  titulo: string;
  prioridad: Prioridad;
  completada: boolean;
}