import { inject, Injectable, signal } from '@angular/core';
import { Corrida } from '../types/Corrida';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CorridaService {
  private http = inject(HttpClient);

  apiUrl: string = environment.apiUrl;

  getCorridas(): Observable<Corrida[]> {
    return this.http.get<Corrida[]>(`${this.apiUrl}/corrida`);
  }

  getCorridaById(idCorrida: string): Observable<Corrida> {
    return this.http.get<Corrida>(`${this.apiUrl}/corrida/${idCorrida}`);
  }

  createCorrida(newCorrida: Corrida): Observable<Corrida> {
    return this.http.post<Corrida>(`${this.apiUrl}/corrida`, newCorrida);
  }

  updateCorrida(corrida: Corrida): Observable<Corrida> {
    return this.http.put<Corrida>(`${this.apiUrl}/corrida/${corrida.id}`, corrida);
  }

  deleteCorrida(idCorrida: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/corrida/${idCorrida}`);
  }
}
