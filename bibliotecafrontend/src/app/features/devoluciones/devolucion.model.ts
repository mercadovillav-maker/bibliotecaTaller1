export interface DetalleDevolucion {
  codinv: number;
  codt: number;
  tituloEjemplar: string;
}

export interface Devolucion {
  codd: number;
  fecha: string;
  codp: number;
  login: string;
  estado: number;
  nombreEstudiante: string;
  detalle: DetalleDevolucion[];
}

export interface PaginaDevoluciones {
  contenido: Devolucion[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

export interface DatosDevolucion {
  codp: number;
  login?: string;
  codinvs: number[];
}