import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EquiposService, Equipo } from '../equipos.service';

@Component({
  selector: 'app-equipos-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Equipos</h2>

    <button (click)="nuevoEquipo()">Nuevo Equipo</button>

    <ul>
      <li *ngFor="let equipo of equipos" (click)="verDetalle(equipo.id)">
        {{ equipo.nombre }} - {{ equipo.ciudad }}
      </li>
    </ul>
  `
})
export class EquiposListComponent implements OnInit {

  equipos: Equipo[] = [];

  constructor(
    private equiposService: EquiposService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.equiposService.getAll().subscribe(data => {
      this.equipos = data;
    });
  }

  verDetalle(id: number) {
    this.router.navigate(['/equipos', id]);
  }

  nuevoEquipo() {
    this.router.navigate(['/equipos/nuevo']);
  }
}

