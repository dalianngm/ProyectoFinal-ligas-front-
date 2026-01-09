import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EntrenadoresService } from '../entrenadores.service';

@Component({
  selector: 'app-entrenadores-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Nuevo Entrenador</h2>

    <input placeholder="Nombre" [(ngModel)]="nombre">
    <input type="number" placeholder="Años de experiencia" [(ngModel)]="experiencia">

    <button (click)="guardar()">Guardar</button>
    <button (click)="cancelar()">Cancelar</button>
  `
})
export class EntrenadoresFormComponent {

  nombre = '';
  experiencia = 0;

  constructor(
    private entrenadoresService: EntrenadoresService,
    private router: Router
  ) {}

  guardar() {
    this.entrenadoresService.create({
      nombre: this.nombre,
      experiencia: this.experiencia
    }).subscribe(() => {
      this.router.navigate(['/entrenadores']);
    });
  }

  cancelar() {
    this.router.navigate(['/entrenadores']);
  }
}

