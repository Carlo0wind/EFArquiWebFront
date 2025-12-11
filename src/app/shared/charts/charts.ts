import {Component, ElementRef, Input, OnChanges, SimpleChanges, ViewChild} from '@angular/core';
import {Chart, ChartOptions, ChartType} from 'chart.js';

@Component({
  selector: 'app-charts',
  imports: [],
  templateUrl: './charts.html',
  styleUrl: './charts.css',
})
export class Charts implements OnChanges {

  @ViewChild('chartCanvas', { static: true }) chartCanvas!: ElementRef;

  @Input() chartType: ChartType = 'bar';

  @Input() labels: string[] = [];
  @Input() data: number[] = [];

  @Input() title: string = '';
  @Input() colors: string[] = ['#42A5F5', '#66BB6A', '#FFA726', '#AB47BC'];

  @Input() options: ChartOptions = {};

  chart!: Chart;

  ngOnChanges(changes: SimpleChanges): void {
    this.renderChart();
  }

  renderChart() {
    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(this.chartCanvas.nativeElement, {
      type: this.chartType,
      data: {
        labels: this.labels,
        datasets: [{
          label: this.title,
          data: this.data,
          backgroundColor: this.colors,
          borderColor: '#00000033',
          borderWidth: 1
        }]
      },
      options: this.options
    });
  }
}
