import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { JugadoresService } from '../jugadores.service';
import { EquiposService, Equipo } from '../../equipos/equipos.service';

@Component({
  selector: 'app-jugadores-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Nuevo Jugador</h2>

    <input placeholder="Nombre" [(ngModel)]="nombre">
    <input placeholder="Posición" [(ngModel)]="posicion">

    <select [(ngModel)]="equipoId">
      <option [ngValue]="null">Selecciona equipo</option>
      <option *ngFor="let equipo of equipos" [ngValue]="equipo.id">
        {{ equipo.nombre }}
      </option>
    </select>

    <button (click)="guardar()">Guardar</button>
    <button (click)="cancelar()">Cancelar</button>
  `
})
export class JugadoresFormComponent implements OnInit {

  nombre = '';
  posicion = '';
  equipoId: number | null = null;

  equipos: Equipo[] = [];

  constructor(
    private jugadoresService: JugadoresService,
    private equiposService: EquiposService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.equiposService.getAll().subscribe(data => {
      this.equipos = data;
    });
  }

  guardar() {
    if (!this.equipoId) return;

    this.jugadoresService.create({
      nombre: this.nombre,
      posicion: this.posicion,
      equipoId: this.equipoId
    }).subscribe(() => {
      this.router.navigate(['/jugadores']);
    });
  }

  cancelar() {
    this.router.navigate(['/jugadores']);
  }
}

