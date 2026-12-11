import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextoApi, Texto, DatosTexto } from '../texto.service';
import { Catalogos } from '../../../core/services/catalogos';
import { Area } from '../../../core/services/area';
import { Editorial } from '../../../core/services/editorial';
import { Tipo } from '../../../core/services/tipo';
import { Autor } from '../../../core/services/autor';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../../../shared/components/modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-texto',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-texto.html',
  styleUrl: './modal-texto.css'
})
export class ModalTexto implements OnInit {

  @Input() texto: Texto | null = null;
  @Input() soloLectura = false;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private textoApi = inject(TextoApi);
  private catalogos = inject(Catalogos);
  private mensaje = inject(Mensaje);

  titulo = '';
  resumen = '';
  isbn = '';
  edicion: number | null = null;
  fechapub = '';
  coda: number | null = null;
  code: number | null = null;
  codtipo: number | null = null;

  archivoPdf: File | null = null;
  nombreDocActual: string | null = null;

  areas = signal<Area[]>([]);
  editoriales = signal<Editorial[]>([]);
  tipos = signal<Tipo[]>([]);
  autores = signal<Autor[]>([]);
  autoresElegidos = signal<Set<number>>(new Set());
  filtroAutor = '';

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.texto !== null;
  }

  get tituloVentana(): string {
    if (this.soloLectura) return 'Datos del Texto';
    return this.esEdicion ? 'Modificar Datos del Texto..' : 'Adicionar Textos..';
  }

  get requiereDocumentoPdf(): boolean {
    if (this.codtipo === null) return false;
    const encontrado = this.tipos().find(t => t.codtipo === this.codtipo);
    return encontrado?.sw === 1;
  }

  ngOnInit(): void {
    this.catalogos.areas().subscribe(l =>
      this.areas.set(l.filter(a => a.estado === 1 || a.coda === this.coda))
    );
    this.catalogos.editoriales().subscribe(l =>
      this.editoriales.set(l.filter(e => e.estado === 1 || e.code === this.code))
    );
    this.catalogos.tipos().subscribe(l =>
      this.tipos.set(l.filter(t => t.estado === 1 || t.codtipo === this.codtipo))
    );
    this.catalogos.autores().subscribe(l =>
      this.autores.set(l.filter(a => a.estado === 1 || this.autoresElegidos().has(a.coda)))
    );

    if (this.texto) {
      this.titulo = this.texto.titulo;
      this.resumen = this.texto.resumen ?? '';
      this.isbn = this.texto.isbn ?? '';
      this.edicion = this.texto.edicion;
      this.fechapub = this.texto.fechapub ? String(this.texto.fechapub).substring(0, 10) : '';
      this.coda = this.texto.coda;
      this.code = this.texto.code;
      this.codtipo = this.texto.codtipo ?? null;
      this.nombreDocActual = this.texto.docum ?? null;

      this.textoApi.listarAutores(this.texto.codt).subscribe(lista => {
        this.autoresElegidos.set(new Set(lista.map(a => a.coda)));
        const actuales = this.autores();
        const faltan = lista.filter(a => !actuales.some(x => x.coda === a.coda));
        if (faltan.length) this.autores.set([...actuales, ...faltan]);
      });
    }
  }

  onArchivoSeleccionado(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files.length > 0 ? input.files[0] : null;
    if (!file) {
      this.archivoPdf = null;
      return;
    }
    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      this.error.set('Solo se permiten archivos en formato PDF.');
      input.value = '';
      this.archivoPdf = null;
      return;
    }
    this.error.set(null);
    this.archivoPdf = file;
  }

  nombreAutor(a: Autor): string {
    return [a.ap, a.am, a.nombre].filter(x => !!x).join(' ');
  }

  get autoresVisibles(): Autor[] {
    const f = this.filtroAutor.trim().toLowerCase();
    return f
      ? this.autores().filter(a => this.nombreAutor(a).toLowerCase().includes(f))
      : this.autores();
  }

  estaElegido(coda: number): boolean {
    return this.autoresElegidos().has(coda);
  }

  alternarAutor(coda: number): void {
    if (this.soloLectura) return;
    this.autoresElegidos.update(actual => {
      const nuevo = new Set(actual);
      if (nuevo.has(coda)) nuevo.delete(coda);
      else nuevo.add(coda);
      return nuevo;
    });
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.titulo.trim()) {
      this.error.set('El título del texto es obligatorio.');
      return;
    }
    if (this.coda === null) {
      this.error.set('Selecciona el área.');
      return;
    }
    if (this.code === null) {
      this.error.set('Selecciona la editorial.');
      return;
    }
    if (!this.esEdicion && this.requiereDocumentoPdf && !this.archivoPdf) {
      this.error.set('El tipo de texto seleccionado requiere adjuntar un archivo PDF.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const datos: DatosTexto = {
      titulo: this.titulo.trim(),
      resumen: this.resumen.trim() || null,
      isbn: this.isbn.trim() || null,
      edicion: this.edicion,
      fechapub: this.fechapub || null,
      coda: this.coda!,
      code: this.code!,
      codtipo: this.codtipo,
      autores: Array.from(this.autoresElegidos())
    };

    const peticion = this.esEdicion
      ? this.textoApi.modificar(this.texto!.codt, datos)
      : this.textoApi.crear(datos);

    peticion.subscribe({
      next: (guardadoTexto) => {
        const codt = guardadoTexto?.codt ?? this.texto?.codt;
        if (this.archivoPdf && codt) {
          this.textoApi.subirDocumento(codt, this.archivoPdf).subscribe({
            next: () => {
              this.guardando.set(false);
              this.mensaje.exito('Texto y documento PDF guardados correctamente.');
              this.guardado.emit();
            },
            error: (err) => {
              this.guardando.set(false);
              const msg = err?.error?.mensaje || 'Texto guardado, pero hubo un error al subir el PDF.';
              this.mensaje.error(msg);
              this.guardado.emit();
            }
          });
        } else {
          this.guardando.set(false);
          this.mensaje.exito(
            this.esEdicion ? 'Texto modificado correctamente.' : 'Texto registrado correctamente.'
          );
          this.guardado.emit();
        }
      },
      error: () => {
        this.guardando.set(false);
        this.mensaje.error('No se pudo guardar los datos. Intenta de nuevo.');
      }
    });
  }

  cancelarConfirmacion(): void {
    this.mostrarConfirmacion.set(false);
  }

  onCancelar(): void {
    this.cancelar.emit();
  }
}