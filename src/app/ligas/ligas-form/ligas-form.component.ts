import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LigasService } from '../ligas.service';

@Component({
  selector: 'app-ligas-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Nueva Liga</h2>

    <input placeholder="Nombre" [(ngModel)]="nombre">
    <input placeholder="País" [(ngModel)]="pais">

    <button (click)="guardar()">Guardar</button>
    <button (click)="cancelar()">Cancelar</button>
  `
})
export class LigasFormComponent {

  nombre = '';
  pais = '';

  constructor(
    private ligasService: LigasService,
    private router: Router
  ) {}

  guardar() {
    this.ligasService.create({
      nombre: this.nombre,
      pais: this.pais
    }).subscribe(() => {
      this.router.navigate(['/ligas']);
    });
  }

  cancelar() {
    this.router.navigate(['/ligas']);
  }
}

