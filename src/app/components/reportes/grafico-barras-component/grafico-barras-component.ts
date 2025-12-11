import {Component, Input, OnChanges, SimpleChanges, ViewChild} from '@angular/core';
import {CantidadIncidentePorTipoDTO} from '../../../services/incidente-service';
import {BaseChartDirective} from 'ng2-charts';
import {
  Chart,
  ChartDataset, ChartOptions,
  ChartType, registerables,
} from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-grafico-barras-component',
  imports: [
    BaseChartDirective
  ],
  templateUrl: './grafico-barras-component.html',
  styleUrl: './grafico-barras-component.css',
})
export class GraficoBarrasComponent implements OnChanges {
@Input() datos: CantidadIncidentePorTipoDTO[] = [];
@Input() titulo: string = 'Gráfico de Barras';
 barChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top'
      }
    }
  };

  barChartLabels: string[] = [];
  barChartType: ChartType = 'bar';
  barChartLegend = true;
  barChartData: ChartDataset[] = [];

  constructor() {
    console.log('GraficoBarrasComponent - Constructor');
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges - Cambios detectados');
    console.log('Datos recibidos:', this.datos);

    if (changes['datos'] && this.datos && this.datos.length > 0) {
    this.actualizarGrafico();
  }
}

private actualizarGrafico(): void {
    console.log('Actualizando gráfico...');

    // Extraer labels (tipos de incidente)
    this.barChartLabels = this.datos.map(d => d.tipoIncidente);

    // Extraer datos (cantidades)
    const cantidades = this.datos.map(d => d.cantidadIncidentes);

    // Configurar dataset
    this.barChartData = [
      {
        data: cantidades,
        label: 'Cantidad de Incidentes',
        backgroundColor: '#2196F3',
        borderColor: '#1976D2',
        borderWidth: 1,
        hoverBackgroundColor: '#1976D2',
        hoverBorderColor: '#0D47A1'
      }
    ];

    console.log('Labels:', this.barChartLabels);
    console.log('Data:', this.barChartData);
  }
}
