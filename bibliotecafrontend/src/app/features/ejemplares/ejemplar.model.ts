export interface Ejemplar {
  codinv: number;
  codt: number;
  tituloTexto: string;
  disponible: number;
  estado: number;
  perResp: string | null;
  perAnula: string | null;
}

export interface PaginaEjemplares {
  contenido: Ejemplar[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

export interface DatosEjemplar {
  codt: number;
  perResp?: string;
}