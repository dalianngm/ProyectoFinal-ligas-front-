import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CompetenciasService, Competencia } from '../competencias.service';

@Component({
  selector: 'app-competencias-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './competencias-form.component.html'
})
export class CompetenciasFormComponent {

  competencia: Competencia = {
    nombre: '',
    fecha: ''
  };

  constructor(private service: CompetenciasService) {}

  guardar(): void {
    this.service.create(this.competencia).subscribe();
  }
}


