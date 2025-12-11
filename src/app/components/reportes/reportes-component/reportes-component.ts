import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CantidadIncidentePorTipoDTO, IncidenteService} from '../../../services/incidente-service';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {GraficoBarrasComponent} from '../grafico-barras-component/grafico-barras-component';
import {TablaDatosComponent} from '../tabla-datos-component/tabla-datos-component';

@Component({
  selector: 'app-reportes-component',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardHeader,
    MatCardContent,
    GraficoBarrasComponent,
    TablaDatosComponent
  ],
  templateUrl: './reportes-component.html',
  styleUrl: './reportes-component.css',
})
export class ReportesComponent implements OnInit {
  datosIncidentes: CantidadIncidentePorTipoDTO[] = [];
  cargando = false;
  error: string | null = null;

  constructor(
    private incidenteService: IncidenteService,
    private cdr: ChangeDetectorRef
) {
    console.log('ReportesComponent - Constructor');
  }

  ngOnInit(): void {
    console.log('ReportesComponent - ngOnInit');
    this.cargarDatos();
  }

  cargarDatos(): void {
    console.log(' Cargando datos...');

    this.cargando = true;
    this.error = null;
    this.datosIncidentes = [];

    this.incidenteService.obtenerCantidadPorTipo().subscribe({
      next: (datos) => {
        console.log('Datos recibidos:', datos);

        this.datosIncidentes = datos;
        this.cargando = false;

        console.log('Estado actualizado:', {
          cargando: this.cargando,
          cantidadDatos: this.datosIncidentes.length
        });

        this.cdr.detectChanges();
        console.log('ejecutado');
      },
      error: (error) => {
        console.error('Error:', error);
        this.error = 'Error al cargar los datos';
        this.cargando = false;

        this.cdr.detectChanges();
      }
    });
  }
}
