import { Injectable, signal } from '@angular/core';
import { Corrida } from '../types/Corrida';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CorridaService {
  API: string = 'http://localhost:3000';

  corridas = signal<Corrida[]>([]);

  constructor(private http: HttpClient) {}

  getCorridas() {
    this.http.get<Corrida[]>(`${this.API}/corrida`).subscribe({
      next: (data) => this.corridas.set(data),
      error: (error) => console.error('Erro ao buscar corridas:', error),
    });
  }

  getCorridaById(idCorrida: string) {
    return this.http.get<Corrida>(`${this.API}/corrida/${idCorrida}`);
  }

  createCorrida(newCorrida: Corrida) {
    this.http.post<Corrida>(`${this.API}/corrida`, newCorrida).subscribe({
      next: (data) => this.corridas.update((prevCorridas) => [...prevCorridas, data]),
      error: (error) => console.error('Error ao cadastrar corrida:', error),
    });
  }

  updateCorrida(corrida: Corrida) {
    this.http.put(`${this.API}/corrida/${corrida.id}`, corrida).subscribe({
      next: () => this.getCorridas(),
      error: (error) => console.error('Erro ao atualizar corrida:', error),
    });
  }

  deleteCorrida(idCorrida: string) {
    this.http.delete(`${this.API}/corrida/${idCorrida}`).subscribe({
      next: () => this.getCorridas(),
      error: (error) => console.error('Erro ao deletar corrida:', error),
    });
  }
}
