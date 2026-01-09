import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EntrenadoresService, Entrenador } from '../entrenadores.service';

@Component({
  selector: 'app-entrenadores-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Entrenadores</h2>

    <button (click)="nuevo()">Nuevo Entrenador</button>

    <ul>
      <li *ngFor="let entrenador of entrenadores">
        {{ entrenador.nombre }} - {{ entrenador.experiencia }} años
      </li>
    </ul>
  `
})
export class EntrenadoresListComponent implements OnInit {

  entrenadores: Entrenador[] = [];

  constructor(
    private entrenadoresService: EntrenadoresService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.entrenadoresService.getAll().subscribe(data => {
      this.entrenadores = data;
    });
  }

  nuevo() {
    this.router.navigate(['/entrenadores/nuevo']);
  }
}

