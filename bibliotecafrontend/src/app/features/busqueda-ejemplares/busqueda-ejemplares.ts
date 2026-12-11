import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TextoApi, Texto, PaginaTextos } from '../textos/texto.service';
import { Catalogos } from '../../core/services/catalogos';
import { Area } from '../../core/services/area';
import { Editorial } from '../../core/services/editorial';
import { Tipo } from '../../core/services/tipo';
import { Mensaje } from '../../core/services/mensaje';

interface ResultadoEjemplar extends Texto {
  autoresTexto: string;
}

@Component({
  selector: 'app-busqueda-ejemplares',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './busqueda-ejemplares.html',
  styleUrl: './busqueda-ejemplares.css'
})
export class BusquedaEjemplares implements OnInit, OnDestroy {

  private textoApi = inject(TextoApi);
  private catalogos = inject(Catalogos);
  private sanitizer = inject(DomSanitizer);
  private mensaje = inject(Mensaje);

  // Filtros opcionales B-20
  filtroTitulo = '';
  filtroAutor = '';
  codaSeleccionada: number | null = null;
  codeSeleccionada: number | null = null;
  codtipoSeleccionado: number | null = null;

  areas = signal<Area[]>([]);
  editoriales = signal<Editorial[]>([]);
  tipos = signal<Tipo[]>([]);

  private nombresAreas = new Map<number, string>();
  private nombresEditoriales = new Map<number, string>();

  resultados = signal<ResultadoEjemplar[]>([]);
  totalElementos = signal<number>(0);
  paginaActual = 0;
  totalPaginas = 0;
  numerosDePagina: number[] = [];

  // Visor B-20.1
  ejemplarSeleccionado = signal<ResultadoEjemplar | null>(null);
  pdfUrlSegura = signal<SafeResourceUrl | null>(null);
  private pdfBlobUrlActual: string | null = null;
  zoomPorcentaje = signal<number>(100);
  errorDocumento = signal<string | null>(null);

  ngOnInit(): void {
    this.catalogos.areas().subscribe(lista => {
      this.areas.set(lista.filter(a => a.estado === 1));
      lista.forEach(a => this.nombresAreas.set(a.coda, a.nombre));
    });
    this.catalogos.editoriales().subscribe(lista => {
      this.editoriales.set(lista.filter(e => e.estado === 1));
      lista.forEach(e => this.nombresEditoriales.set(e.code, e.nombre));
    });
    this.catalogos.tipos().subscribe(lista => {
      this.tipos.set(lista.filter(t => t.estado === 1));
    });

    this.buscar();
  }

  ngOnDestroy(): void {
    this.liberarBlobUrl();
  }

  buscar(pagina = 0): void {
    this.paginaActual = pagina;
    const textoFiltro = [this.filtroTitulo.trim(), this.filtroAutor.trim()]
      .filter(Boolean)
      .join(' ') || undefined;

    this.textoApi.buscarAvanzado({
      filtro: textoFiltro,
      estado: 1,
      coda: this.codaSeleccionada,
      code: this.codeSeleccionada,
      codtipo: this.codtipoSeleccionado,
      pagina: this.paginaActual
    }).subscribe({
      next: (res: PaginaTextos) => {
        this.totalElementos.set(res.totalElementos);
        this.totalPaginas = res.totalPaginas;
        this.numerosDePagina = Array.from({ length: res.totalPaginas }, (_, i) => i);

        const base: ResultadoEjemplar[] = res.contenido.map(t => ({
          ...t,
          autoresTexto: 'Cargando autores...'
        }));
        this.resultados.set(base);

        // Cargar autores por cada texto y aplicar filtro específico de autor si se escribió
        res.contenido.forEach((t, idx) => {
          this.textoApi.listarAutores(t.codt).subscribe({
            next: autores => {
              const nombres = autores
                .map(a => [a.nombre, a.ap, a.am].filter(Boolean).join(' '))
                .join(', ') || 'Sin autor registrado';

              this.resultados.update(actual => {
                const copia = [...actual];
                if (copia[idx]) {
                  copia[idx] = { ...copia[idx], autoresTexto: nombres };
                }
                const autorQuery = this.filtroAutor.trim().toLowerCase();
                if (autorQuery) {
                  return copia.filter(item =>
                    item.autoresTexto.toLowerCase().includes(autorQuery) ||
                    item.titulo.toLowerCase().includes(autorQuery)
                  );
                }
                return copia;
              });
            },
            error: () => {
              this.resultados.update(actual => {
                const copia = [...actual];
                if (copia[idx]) copia[idx] = { ...copia[idx], autoresTexto: 'No disponible' };
                return copia;
              });
            }
          });
        });
      },
      error: () => this.mensaje.error('No se pudo realizar la búsqueda de ejemplares.')
    });
  }

  limpiarFiltros(): void {
    this.filtroTitulo = '';
    this.filtroAutor = '';
    this.codaSeleccionada = null;
    this.codeSeleccionada = null;
    this.codtipoSeleccionado = null;
    this.cerrarVisor();
    this.buscar(0);
  }

  nombreArea(coda: number): string {
    return this.nombresAreas.get(coda) ?? 'Área';
  }

  nombreEditorial(code: number): string {
    return this.nombresEditoriales.get(code) ?? 'Editorial';
  }

  visualizarEjemplar(item: ResultadoEjemplar): void {
    this.ejemplarSeleccionado.set(item);
    this.zoomPorcentaje.set(100);
    this.errorDocumento.set(null);
    this.liberarBlobUrl();

    this.textoApi.obtenerDocumentoBlob(item.codt).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        this.pdfBlobUrlActual = url;
        this.pdfUrlSegura.set(this.sanitizer.bypassSecurityTrustResourceUrl(url));
      },
      error: () => {
        this.pdfUrlSegura.set(null);
        this.errorDocumento.set('Este ejemplar no tiene un documento PDF digital disponible.');
      }
    });
  }

  cambiarZoom(delta: number): void {
    const nuevo = Math.min(150, Math.max(70, this.zoomPorcentaje() + delta));
    this.zoomPorcentaje.set(nuevo);
  }

  abrirEnNuevaPestana(): void {
    if (this.pdfBlobUrlActual) {
      window.open(this.pdfBlobUrlActual, '_blank');
    }
  }

  cerrarVisor(): void {
    this.ejemplarSeleccionado.set(null);
    this.errorDocumento.set(null);
    this.liberarBlobUrl();
  }

  private liberarBlobUrl(): void {
    if (this.pdfBlobUrlActual) {
      URL.revokeObjectURL(this.pdfBlobUrlActual);
      this.pdfBlobUrlActual = null;
    }
    this.pdfUrlSegura.set(null);
  }
}