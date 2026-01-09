import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EquiposService } from '../equipos.service';

@Component({
  selector: 'app-equipos-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Nuevo Equipo</h2>

    <input placeholder="Nombre" [(ngModel)]="nombre">
    <input placeholder="Ciudad" [(ngModel)]="ciudad">

    <button (click)="guardar()">Guardar</button>
    <button (click)="cancelar()">Cancelar</button>
  `
})
export class EquiposFormComponent {

  nombre = '';
  ciudad = '';

  constructor(
    private equiposService: EquiposService,
    private router: Router
  ) {}

  guardar() {
    this.equiposService.create({
      nombre: this.nombre,
      ciudad: this.ciudad
    }).subscribe(() => {
      this.router.navigate(['/equipos']);
    });
  }

  cancelar() {
    this.router.navigate(['/equipos']);
  }
}

