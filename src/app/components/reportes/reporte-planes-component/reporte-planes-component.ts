import {Component, OnInit} from '@angular/core';
import {PlanAlimenticioService} from '../../../services/plan-alimenticio-service';
import {FormsModule} from '@angular/forms';
import {Charts} from '../../../shared/charts/charts';
import {NgIf} from '@angular/common';
import {IncidenteService} from '../../../services/incidente-service';

@Component({
  selector: 'app-reporte-planes-component',
  imports: [
    FormsModule,
    Charts,
    NgIf
  ],
  templateUrl: './reporte-planes-component.html',
  styleUrl: './reporte-planes-component.css',
})
export class ReportePlanesComponent{
  fechaInicio!: string;
  fechaFin!: string;

  labels: string[] = [];
  data: number[] = [];

  loading = false;

  constructor(private planAlimenticioService: PlanAlimenticioService) {}

  filtrar() {
    this.loading = true;

    this.planAlimenticioService
      .obtenerCantidadPorTipo(this.fechaInicio, this.fechaFin)
      .subscribe(response => {
        this.labels = response.map(r => r.tipoPlanAlimenticio);
        this.data  = response.map(r => r.cantidadPlanes);
        this.loading = false;
      });
  }
}
