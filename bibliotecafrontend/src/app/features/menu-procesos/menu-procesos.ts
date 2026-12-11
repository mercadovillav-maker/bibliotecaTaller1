import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';
import { Catalogos } from '../../core/services/catalogos';
import { MenuAdminApi, MenuItem } from '../../core/services/menu-admin';
import { ProcesoItem } from '../../core/services/proceso';
import { Mensaje } from '../../core/services/mensaje';
import { Ui } from '../../core/services/ui';
import { diferencia, iguales } from '../../core/utils/conjuntos';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-menu-procesos',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './menu-procesos.html',
  styleUrl: './menu-procesos.css'
})
export class MenuProcesos implements OnInit {

  private catalogos = inject(Catalogos);
  private api = inject(MenuAdminApi);
  private mensaje = inject(Mensaje);
  private ui = inject(Ui);

  menus = signal<MenuItem[]>([]);
  procesos = signal<ProcesoItem[]>([]);

  codm: number | null = null;
  private original = new Set<number>();
  elegidos = signal<Set<number>>(new Set());

  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  ngOnInit(): void {
    this.catalogos.menus().subscribe(l => this.menus.set(l));
    this.catalogos.procesos().subscribe(l => this.procesos.set(l));
  }

  onMenuCambiado(): void {
    this.original = new Set();
    this.elegidos.set(new Set());
    if (this.codm === null) return;

    this.api.listarProcesos(this.codm).subscribe(lista => {
      this.original = new Set(lista.map(p => p.codp));
      this.elegidos.set(new Set(this.original));
    });
  }

  marcado(codp: number): boolean {
    return this.elegidos().has(codp);
  }

  alternar(codp: number): void {
    this.elegidos.update(actual => {
      const nuevo = new Set(actual);
      if (nuevo.has(codp)) nuevo.delete(codp); else nuevo.add(codp);
      return nuevo;
    });
  }

  get hayCambios(): boolean {
    return !iguales(this.original, this.elegidos());
  }

  descartar(): void {
    this.elegidos.set(new Set(this.original));
  }

  pedirGuardar(): void {
    this.mostrarConfirmacion.set(true);
  }

  cancelarGuardar(): void {
    this.mostrarConfirmacion.set(false);
  }

  confirmarGuardar(): void {
    this.mostrarConfirmacion.set(false);
    if (this.codm === null) return;

    const codm = this.codm;
    const elegidos = this.elegidos();
    const peticiones: Observable<unknown>[] = [
      ...diferencia(elegidos, this.original).map(codp => this.api.asignarProceso(codm, codp)),
      ...diferencia(this.original, elegidos).map(codp => this.api.quitarProceso(codm, codp))
    ];
    if (peticiones.length === 0) return;

    this.guardando.set(true);
    forkJoin(peticiones).subscribe({
      next: () => {
        this.guardando.set(false);
        this.original = new Set(elegidos);
        this.mensaje.exito('Procesos del menú actualizados correctamente.');
        this.ui.pedirRecargaMenus();
      },
      error: () => {
        this.guardando.set(false);
        this.mensaje.error('No se pudo guardar los cambios. Intenta de nuevo.');
        this.onMenuCambiado();
      }
    });
  }
} 