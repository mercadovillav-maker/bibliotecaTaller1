export interface DetallePrestamo {
  codinv: number;
  codt: number;
  tituloTexto: string;
  estado: number;
}

export interface Prestamo {
  codp: number;
  fecha: string;
  fini: string;
  ffin: string;
  tipopres: number;
  estado: number;
  ci: number;
  login: string;
  nombrePersona: string;
  detalle: DetallePrestamo[];
}

export interface PaginaPrestamos {
  contenido: Prestamo[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

export interface DatosPrestamo {
  ci: number;
  tipopres: number;
  fini: string;
  ffin: string;
  login?: string;
  codinvs: number[];
}