import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { JugadoresService, Jugador } from '../jugadores.service';

@Component({
  selector: 'app-jugadores-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Jugadores</h2>

    <button (click)="nuevoJugador()">Nuevo Jugador</button>

    <ul>
      <li *ngFor="let jugador of jugadores" (click)="verDetalle(jugador.id)">
        {{ jugador.nombre }} - {{ jugador.posicion }}
        <span *ngIf="jugador.equipoNombre">
          ({{ jugador.equipoNombre }})
        </span>
      </li>
    </ul>
  `
})
export class JugadoresListComponent implements OnInit {

  jugadores: Jugador[] = [];

  constructor(
    private jugadoresService: JugadoresService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.jugadoresService.getAll().subscribe(data => {
      this.jugadores = data;
    });
  }

  verDetalle(id: number) {
    this.router.navigate(['/jugadores', id]);
  }

  nuevoJugador() {
    this.router.navigate(['/jugadores/nuevo']);
  }
}

