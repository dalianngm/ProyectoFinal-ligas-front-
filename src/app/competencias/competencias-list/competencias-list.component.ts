import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CompetenciasService } from '../competencias.service';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './competencias-list.component.html'
})
export class CompetenciasListComponent implements OnInit {

  competencias: any[] = [];

  constructor(private service: CompetenciasService) {}

  ngOnInit(): void {
    this.service.getAll().subscribe({
      next: (data: any[]) => {
        this.competencias = data;
      },
      error: (err) => {
        console.error('Error al cargar competencias', err);
      }
    });
  }
}



