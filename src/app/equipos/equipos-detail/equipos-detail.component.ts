import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { EquiposService, Equipo } from '../equipos.service';

@Component({
  selector: 'app-equipos-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="equipo">
      <h2>{{ equipo.nombre }}</h2>
      <p>Ciudad: {{ equipo.ciudad }}</p>

      <button (click)="volver()">Volver</button>
    </div>
  `
})
export class EquiposDetailComponent implements OnInit {

  equipo?: Equipo;

  constructor(
    private route: ActivatedRoute,
    private equiposService: EquiposService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.equiposService.getById(id).subscribe(data => {
      this.equipo = data;
    });
  }

  volver() {
    this.router.navigate(['/equipos']);
  }
}

