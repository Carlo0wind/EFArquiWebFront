import {Component, OnInit} from '@angular/core';
import {Charts} from '../../../shared/charts/charts';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';
import {IncidenteService} from '../../../services/incidente-service';

@Component({
  selector: 'app-reporte-incidentes-component',
  imports: [
    Charts,
    FormsModule,
    NgIf
  ],
  templateUrl: './reporte-incidentes-component.html',
  styleUrl: './reporte-incidentes-component.css',
})
export class ReporteIncidentesComponent implements OnInit {

  labels: string[] = [];
  data: number[] = [];

  constructor(private incidenteService: IncidenteService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos() {
    this.incidenteService.obtenerCantidadPorTipo().subscribe((resp) => {
      this.labels = resp.map(x => x.tipoIncidente);
      this.data   = resp.map(x => x.cantidadIncidentes);
    });
  }
}
