// /**
//  * 🔄 ADAPTADORES PARA CONVERTIR DTOs A FORMATO DE GRÁFICO
//  *
//  * Estos métodos convierten tus objetos DTO al formato que necesita
//  * el componente genérico de gráficos
//  */
//
// import { CantidadIncidentePorTipoDTO } from '../services/incidente-service';
//
// /**
//  * 📊 Convierte array de DTOs a formato de gráfico
//  * @param dtos - Array de objetos DTO
//  * @returns Objeto con datos y labels separados
//  */
// export function convertirDTOAGrafico(dtos: CantidadIncidentePorTipoDTO[]) {
//   return {
//     datos: dtos.map(dto => dto.cantidadIncidentes),
//     labels: dtos.map(dto => dto.tipoIncidente)
//   };
// }
//
// /**
//  * 📊 Convierte cualquier array de objetos a formato de gráfico
//  * @param objetos - Array de objetos
//  * @param campoDato - Nombre del campo numérico
//  * @param campoLabel - Nombre del campo de etiqueta
//  * @returns Objeto con datos y labels separados
//  */
// export function convertirObjetosAGrafico<T>(
//   objetos: T[],
//   campoDato: keyof T,
//   campoLabel: keyof T
// ) {
//   return {
//     datos: objetos.map(obj => Number(obj[campoDato])),
//     labels: objetos.map(obj => String(obj[campoLabel]))
//   };
// }

// USO EN COMPONENTE CON GRAFICO
//
// <!-- Gráfico de Barras -->
// <div class="grid-item">
// <app-grafico-generico
//   [datos]="datosGrafico"
//   [labels]="labelsGrafico"
//   [tipo]="'bar'"
//   [titulo]="'Figura 1. Cantidad de incidentes por tipo'"
//   [labelDataset]="'Cantidad de Incidentes'"
//   [altura]="400">
//   </app-grafico-generico>
//   </div>
//
//   <!-- Gráfico Circular -->
//   <div class="grid-item">
// <app-grafico-generico
//   [datos]="datosGrafico"
//   [labels]="labelsGrafico"
//   [tipo]="'pie'"
//   [titulo]="'Figura 2. Distribución de incidentes'"
//   [altura]="400">
//   </app-grafico-generico>
//   </div>
//
//   <!-- Gráfico de Dona -->
//   <div class="grid-item">
// <app-grafico-generico
//   [datos]="datosGrafico"
//   [labels]="labelsGrafico"
//   [tipo]="'doughnut'"
//   [titulo]="'Figura 3. Incidentes (Dona)'"
//   [altura]="400">
//   </app-grafico-generico>
//   </div>


// import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
// import { CantidadIncidentePorTipoDTO, IncidenteService } from '../../../services/incidente-service';
// import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
// import { MatButton, MatIconButton } from '@angular/material/button';
// import { MatTooltip } from '@angular/material/tooltip';
// import { MatIcon } from '@angular/material/icon';
// import { MatProgressSpinner } from '@angular/material/progress-spinner';
// import { GraficoGenericoComponent } from '../grafico-generico/grafico-generico.component';
// import { TablaDatosComponent } from '../tabla-datos-component/tabla-datos-component';
// import { convertirDTOAGrafico } from '../../../utils/adaptador-grafico';
//
// @Component({
//   selector: 'app-reportes-component',
//   standalone: true,
//   imports: [
//     MatCard,
//     MatCardTitle,
//     MatCardHeader,
//     MatIconButton,
//     MatTooltip,
//     MatIcon,
//     MatCardContent,
//     MatProgressSpinner,
//     MatButton,
//     GraficoGenericoComponent,
//     TablaDatosComponent
//   ],
//   templateUrl: './reportes-component.html',
//   styleUrl: './reportes-component.css',
// })
// export class ReportesComponent implements OnInit {
//   datosIncidentes: CantidadIncidentePorTipoDTO[] = [];
//   cargando = false;
//   error: string | null = null;
//
//   // 📊 Datos para los gráficos
//   datosGrafico: number[] = [];
//   labelsGrafico: string[] = [];
//
//   constructor(
//     private incidenteService: IncidenteService,
//     private cdr: ChangeDetectorRef
//   ) {
//     console.log('🟢 ReportesComponent - Constructor');
//   }
//
//   ngOnInit(): void {
//     console.log('🟢 ReportesComponent - ngOnInit');
//     this.cargarDatos();
//   }
//
//   cargarDatos(): void {
//     console.log('🔵 Cargando datos...');
//     this.cargando = true;
//     this.error = null;
//
//     this.incidenteService.obtenerCantidadPorTipo().subscribe({
//       next: (datos) => {
//         console.log('✅ Datos recibidos:', datos);
//
//         // Guardar datos originales
//         this.datosIncidentes = datos;
//
//         // Convertir a formato de gráfico
//         const graficoData = convertirDTOAGrafico(datos);
//         this.datosGrafico = graficoData.datos;
//         this.labelsGrafico = graficoData.labels;
//
//         this.cargando = false;
//         this.cdr.detectChanges();
//       },
//       error: (error) => {
//         console.error('❌ Error:', error);
//         this.error = 'Error al cargar los datos';
//         this.cargando = false;
//         this.cdr.detectChanges();
//       }
//     });
//   }
// }
