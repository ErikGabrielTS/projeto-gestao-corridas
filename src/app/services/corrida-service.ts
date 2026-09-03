import { inject, Injectable, signal } from '@angular/core';
import { Corrida } from '../types/Corrida';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CorridaService {
  http = inject(HttpClient);
  API: string = 'http://localhost:3000';

  corridas = signal<Corrida[]>([]);

  getCorridas(): Observable<Corrida[]> {
    return this.http.get<Corrida[]>(`${this.API}/corrida`);
  }

  getCorridaById(idCorrida: string): Observable<Corrida> {
    return this.http.get<Corrida>(`${this.API}/corrida/${idCorrida}`);
  }

  createCorrida(newCorrida: Corrida): Observable<Corrida> {
    return this.http.post<Corrida>(`${this.API}/corrida`, newCorrida);
  }

  updateCorrida(corrida: Corrida): Observable<Corrida> {
    return this.http.put<Corrida>(`${this.API}/corrida/${corrida.id}`, corrida);
  }

  deleteCorrida(idCorrida: string): Observable<void> {
    return this.http.delete<void>(`${this.API}/corrida/${idCorrida}`);
  }
}
