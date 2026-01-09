import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { JugadoresService, Jugador } from '../jugadores.service';

@Component({
  selector: 'app-jugadores-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="jugador">
      <h2>{{ jugador.nombre }}</h2>
      <p>Posición: {{ jugador.posicion }}</p>
      <p>Equipo ID: {{ jugador.equipoId }}</p>

      <button (click)="volver()">Volver</button>
    </div>
  `
})
export class JugadoresDetailComponent implements OnInit {

  jugador?: Jugador;

  constructor(
    private route: ActivatedRoute,
    private jugadoresService: JugadoresService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.jugadoresService.getById(id).subscribe(data => {
      this.jugador = data;
    });
  }

  volver() {
    this.router.navigate(['/jugadores']);
  }
}

