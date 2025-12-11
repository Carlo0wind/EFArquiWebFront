import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment';

export interface CantidadIncidentePorTipoDTO {
  tipoIncidente: string;
  cantidadIncidentes: number;
}

@Injectable({
  providedIn: 'root',
})
export class IncidenteService {
  private apiUrl = `${environment.apiUrl}/garcia/incidentes`;
  constructor(private http: HttpClient) {}

  obtenerCantidadPorTipo(): Observable<CantidadIncidentePorTipoDTO[]> {
    return this.http.get<CantidadIncidentePorTipoDTO[]>(
      `${this.apiUrl}/reporte/cantidad-por-tipo`
    );
  }
}
