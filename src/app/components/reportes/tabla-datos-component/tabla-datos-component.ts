import {Component, Input} from '@angular/core';
import {CantidadIncidentePorTipoDTO} from '../../../services/incidente-service';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef,
  MatRow, MatRowDef,
  MatTable
} from '@angular/material/table';

@Component({
  selector: 'app-tabla-datos-component',
  imports: [
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatHeaderCellDef,
    MatCellDef,
    MatHeaderRowDef,
    MatRowDef
  ],
  templateUrl: './tabla-datos-component.html',
  styleUrl: './tabla-datos-component.css',
})
export class TablaDatosComponent {
  @Input() datos: CantidadIncidentePorTipoDTO[] = [];
  @Input() titulo: string = 'Tabla de Datos';
  displayedColumns: string[] = ['tipoIncidente', 'cantidadIncidentes'];
}
