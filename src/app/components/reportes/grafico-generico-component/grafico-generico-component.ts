// import { Component, Input, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
// import { ChartDataset, ChartOptions, ChartType } from 'chart.js';
// import { BaseChartDirective } from 'ng2-charts';
// import { Chart, registerables } from 'chart.js';
//
// // ✅ Registrar todos los componentes de Chart.js
// Chart.register(...registerables);
//
// /**
//  * 🎯 COMPONENTE GENÉRICO DE GRÁFICOS
//  *
//  * Este componente puede mostrar diferentes tipos de gráficos:
//  * - Barras (bar)
//  * - Líneas (line)
//  * - Circular/Pie (pie)
//  * - Dona (doughnut)
//  * - Radar (radar)
//  * - Polar (polarArea)
//  *
//  * @example
//  * <app-grafico-generico
//  *   [datos]="misDatos"
//  *   [labels]="misLabels"
//  *   [tipo]="'pie'"
//  *   [titulo]="'Mi Gráfico'"
//  *   [colores]="misColores">
//  * </app-grafico-generico>
//  */
// @Component({
//   selector: 'app-grafico-generico',
//   standalone: true,
//   imports: [BaseChartDirective],
//   templateUrl: './grafico-generico.component.html',
//   styleUrl: './grafico-generico.component.css',
// })
// export class GraficoGenericoComponent implements OnChanges {
//
//   // ========================================
//   // 📥 INPUTS - Datos que recibe el componente
//   // ========================================
//
//   /**
//    * 📊 Datos numéricos del gráfico
//    * @example [15, 8, 12, 5]
//    */
//   @Input() datos: number[] = [];
//
//   /**
//    * 🏷️ Etiquetas para cada dato (eje X o leyenda)
//    * @example ['Robo', 'Accidente', 'Vandalismo', 'Violencia']
//    */
//   @Input() labels: string[] = [];
//
//   /**
//    * 📈 Tipo de gráfico a mostrar
//    * Valores posibles: 'bar' | 'line' | 'pie' | 'doughnut' | 'radar' | 'polarArea'
//    * @default 'bar'
//    */
//   @Input() tipo: ChartType = 'bar';
//
//   /**
//    * 📝 Título del gráfico
//    * @default 'Gráfico'
//    */
//   @Input() titulo: string = 'Gráfico';
//
//   /**
//    * 🎨 Colores personalizados para el gráfico
//    * Si no se proporciona, usa colores predeterminados
//    * @example ['#FF6384', '#36A2EB', '#FFCE56']
//    */
//   @Input() colores?: string[];
//
//   /**
//    * 📊 Etiqueta del dataset (aparece en la leyenda)
//    * @default 'Datos'
//    */
//   @Input() labelDataset: string = 'Datos';
//
//   /**
//    * 📏 Altura del gráfico en píxeles
//    * @default 400
//    */
//   @Input() altura: number = 400;
//
//   /**
//    * 🎛️ Mostrar leyenda
//    * @default true
//    */
//   @Input() mostrarLeyenda: boolean = true;
//
//   /**
//    * 📊 Mostrar valores en el gráfico
//    * @default false
//    */
//   @Input() mostrarValores: boolean = false;
//
//   // ========================================
//   // 🎨 CONFIGURACIÓN DEL GRÁFICO
//   // ========================================
//
//   /**
//    * 🎨 Colores predeterminados para diferentes tipos de gráficos
//    */
//   private coloresPredeterminados = {
//     // Colores para gráficos circulares (pie, doughnut, polarArea)
//     circulares: [
//       '#FF6384', // Rosa
//       '#36A2EB', // Azul
//       '#FFCE56', // Amarillo
//       '#4BC0C0', // Verde agua
//       '#9966FF', // Púrpura
//       '#FF9F40', // Naranja
//       '#FF6384', // Rosa claro
//       '#C9CBCF', // Gris
//     ],
//     // Color para gráficos de barras/líneas
//     barras: '#2196F3',
//     barrasBorde: '#1976D2',
//   };
//
//   /**
//    * ⚙️ Opciones del gráfico
//    * Se configuran dinámicamente según el tipo
//    */
//   chartOptions: ChartOptions = {};
//
//   /**
//    * 📊 Datos del gráfico en formato Chart.js
//    */
//   chartData: ChartDataset[] = [];
//
//   /**
//    * 🏷️ Labels del gráfico
//    */
//   chartLabels: string[] = [];
//
//   /**
//    * 📈 Tipo del gráfico
//    */
//   chartType: ChartType = 'bar';
//
//   /**
//    * 🎭 Mostrar leyenda
//    */
//   chartLegend = true;
//
//   // ========================================
//   // 🏗️ CONSTRUCTOR
//   // ========================================
//
//   constructor(private cdr: ChangeDetectorRef) {
//     console.log('🟢 GraficoGenericoComponent - Constructor');
//   }
//
//   // ========================================
//   // 🔄 LIFECYCLE HOOKS
//   // ========================================
//
//   /**
//    * 🔄 Detecta cambios en los inputs
//    * Se ejecuta cada vez que cambian los datos de entrada
//    */
//   ngOnChanges(changes: SimpleChanges): void {
//     console.log('🔵 GraficoGenericoComponent - Cambios detectados:', changes);
//
//     // Si cambiaron los datos o labels, actualizar el gráfico
//     if (changes['datos'] || changes['labels'] || changes['tipo']) {
//       this.actualizarGrafico();
//     }
//   }
//
//   // ========================================
//   // 🔧 MÉTODOS PRIVADOS
//   // ========================================
//
//   /**
//    * 🔄 Actualiza la configuración y datos del gráfico
//    */
//   private actualizarGrafico(): void {
//     console.log('📊 Actualizando gráfico genérico...');
//     console.log('📊 Tipo:', this.tipo);
//     console.log('📊 Datos:', this.datos);
//     console.log('📊 Labels:', this.labels);
//
//     // Validar que haya datos
//     if (!this.datos || this.datos.length === 0) {
//       console.warn('⚠️ No hay datos para mostrar');
//       return;
//     }
//
//     // Configurar el tipo de gráfico
//     this.chartType = this.tipo;
//     this.chartLabels = this.labels;
//     this.chartLegend = this.mostrarLeyenda;
//
//     // Configurar opciones según el tipo de gráfico
//     this.configurarOpciones();
//
//     // Configurar datos según el tipo de gráfico
//     this.configurarDatos();
//
//     // Forzar detección de cambios
//     this.cdr.detectChanges();
//     console.log('✅ Gráfico actualizado');
//   }
//
//   /**
//    * ⚙️ Configura las opciones del gráfico según su tipo
//    */
//   private configurarOpciones(): void {
//     // Determinar si es un gráfico circular
//     const esCircular = ['pie', 'doughnut', 'polarArea'].includes(this.tipo);
//
//     // Opciones base para todos los gráficos
//     const opcionesBase: ChartOptions = {
//       responsive: true,
//       maintainAspectRatio: false,
//       plugins: {
//         legend: {
//           display: this.mostrarLeyenda,
//           position: esCircular ? 'right' : 'top',
//           labels: {
//             font: {
//               size: 12
//             },
//             padding: 15
//           }
//         },
//         tooltip: {
//           backgroundColor: 'rgba(0, 0, 0, 0.8)',
//           padding: 12,
//           titleFont: {
//             size: 14
//           },
//           bodyFont: {
//             size: 13
//           },
//           callbacks: {
//             label: (context) => {
//               const label = context.label || '';
//               const value = context.parsed.y ?? context.parsed;
//
//               // Para gráficos circulares, mostrar porcentaje
//               if (esCircular) {
//                 const total = this.datos.reduce((a, b) => a + b, 0);
//                 const porcentaje = ((value / total) * 100).toFixed(1);
//                 return `${label}: ${value} (${porcentaje}%)`;
//               }
//
//               return `${this.labelDataset}: ${value}`;
//             }
//           }
//         }
//       }
//     };
//
//     // Opciones específicas para gráficos con ejes (barras, líneas)
//     if (!esCircular) {
//       opcionesBase.scales = {
//         x: {
//           grid: {
//             display: this.tipo === 'line'
//           },
//           ticks: {
//             font: {
//               size: 11
//             }
//           }
//         },
//         y: {
//           beginAtZero: true,
//           ticks: {
//             stepSize: 1,
//             font: {
//               size: 11
//             },
//             callback: function(value) {
//               // Solo mostrar números enteros
//               return Number.isInteger(value) ? value : '';
//             }
//           },
//           grid: {
//             color: '#e0e0e0'
//           }
//         }
//       };
//     }
//
//     // Opciones específicas para gráfico de dona
//     if (this.tipo === 'doughnut') {
//       opcionesBase.cutout = '60%'; // Tamaño del agujero central
//     }
//
//     this.chartOptions = opcionesBase;
//   }
//
//   /**
//    * 📊 Configura los datos del gráfico según su tipo
//    */
//   private configurarDatos(): void {
//     const esCircular = ['pie', 'doughnut', 'polarArea'].includes(this.tipo);
//
//     // Obtener colores
//     const coloresAUsar = this.obtenerColores(esCircular);
//
//     // Configurar dataset
//     const dataset: ChartDataset = {
//       data: this.datos,
//       label: this.labelDataset,
//     };
//
//     // Configuración específica para gráficos circulares
//     if (esCircular) {
//       dataset.backgroundColor = coloresAUsar;
//       dataset.borderColor = '#ffffff';
//       dataset.borderWidth = 2;
//       dataset.hoverBorderColor = '#ffffff';
//       dataset.hoverBorderWidth = 3;
//     }
//     // Configuración para gráficos de barras/líneas
//     else {
//       dataset.backgroundColor = coloresAUsar[0];
//       dataset.borderColor = this.coloresPredeterminados.barrasBorde;
//       dataset.borderWidth = this.tipo === 'line' ? 2 : 1;
//
//       // Configuración específica para líneas
//       if (this.tipo === 'line') {
//
//         dataset.fill = false;
//         dataset.tension = 0.4; // Suavizar líneas
//         dataset.pointRadius = 4;
//         dataset.pointHoverRadius = 6;
//         dataset.pointBackgroundColor = coloresAUsar[0];
//         dataset.pointBorderColor = '#ffffff';
//         dataset.pointBorderWidth = 2;
//       }
//     }
//
//     this.chartData = [dataset];
//   }
//
//   /**
//    * 🎨 Obtiene los colores a usar en el gráfico
//    * @param esCircular - Si es un gráfico circular
//    * @returns Array de colores
//    */
//   private obtenerColores(esCircular: boolean): string[] {
//     // Si el usuario proporcionó colores, usarlos
//     if (this.colores && this.colores.length > 0) {
//       return this.colores;
//     }
//
//     // Si es circular, devolver array de colores
//     if (esCircular) {
//       // Repetir colores si hay más datos que colores
//       const colores = [...this.coloresPredeterminados.circulares];
//       while (colores.length < this.datos.length) {
//         colores.push(...this.coloresPredeterminados.circulares);
//       }
//       return colores.slice(0, this.datos.length);
//     }
//
//     // Para barras/líneas, devolver un solo color
//     return [this.coloresPredeterminados.barras];
//   }
// }
