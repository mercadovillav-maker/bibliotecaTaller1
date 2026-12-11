import { Injectable, signal } from '@angular/core';

export type TipoMensaje = 'exito' | 'error' | 'advertencia' | 'info';

export interface EstadoMensaje {
  visible: boolean;
  tipo: TipoMensaje;
  titulo: string;
  texto: string;
}

@Injectable({ providedIn: 'root' })
export class Mensaje {

  estado = signal<EstadoMensaje>({
    visible: false,
    tipo: 'info',
    titulo: '',
    texto: '',
  });

  private temporizador: ReturnType<typeof setTimeout> | undefined;

  mostrar(tipo: TipoMensaje, texto: string, titulo?: string): void {
    this.estado.set({
      visible: true,
      tipo,
      texto,
      titulo: titulo ?? this.tituloPorDefecto(tipo),
    });

    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => this.cerrar(), 3500);
  }

  exito(texto: string, titulo?: string): void {
    this.mostrar('exito', texto, titulo);
  }

  error(texto: string, titulo?: string): void {
    this.mostrar('error', texto, titulo);
  }

  advertencia(texto: string, titulo?: string): void {
    this.mostrar('advertencia', texto, titulo);
  }

  info(texto: string, titulo?: string): void {
    this.mostrar('info', texto, titulo);
  }

  cerrar(): void {
    clearTimeout(this.temporizador);
    this.estado.update(actual => ({ ...actual, visible: false }));
  }

  private tituloPorDefecto(tipo: TipoMensaje): string {
    switch (tipo) {
      case 'exito': return 'Operación exitosa';
      case 'error': return 'Ocurrió un error';
      case 'advertencia': return 'Atención';
      default: return 'Aviso';
    }
  }
}