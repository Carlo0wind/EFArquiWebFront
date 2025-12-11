import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {catchError, Observable, throwError} from 'rxjs';
import {tap} from 'rxjs/operators';

export interface CantidadPlanes {
  tipoPlanAlimenticio: string;
  cantidadPlanes: number;
}

@Injectable({
  providedIn: 'root',
})
export class PlanAlimenticioService {
  private apiUrl = `${environment.apiUrl}/garcia/planesalimenticios`;
  constructor(private http: HttpClient) {}

  obtenerCantidadPorTipo(fechaInicio: string, fechaFin: string): Observable<CantidadPlanes[]> {
    let params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);
    return this.http.get<CantidadPlanes[]>(`${this.apiUrl}/reporte/cantidad-por-tipo`, { params });
  }
}
