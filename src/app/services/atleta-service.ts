import { Injectable, signal } from '@angular/core';
import { Atleta } from '../types/Atleta';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AtletaService {
  API: string = 'http://localhost:3000';

  atletas = signal<Atleta[]>([]);

  constructor(private http: HttpClient) {}

  getAtletas() {
    this.http.get<Atleta[]>(`${this.API}/atleta`).subscribe({
      next: (data) => this.atletas.set(data),
      error: (error) => console.error('Erro ao buscar atletas:', error),
    });
  }

  getAtletaById(idAtleta: string) {
    return this.http.get<Atleta>(`${this.API}/atleta/${idAtleta}`);
  }

  createAtleta(newAtleta: Atleta) {
    this.http.post<Atleta>(`${this.API}/atleta`, newAtleta).subscribe({
      next: (data) => this.getAtletas(),
      error: (error) => console.error('Erro ao cadastrar atleta:', error),
    });
  }

  updateAtleta(atleta: Atleta) {
    this.http.put(`${this.API}/atleta/${atleta.id}`, atleta).subscribe({
      next: () => this.getAtletas(),
      error: (error) => console.error('Erro ao atualizar atleta:', error),
    });
  }

  deleteAtleta(idAtleta: string) {
    this.http.delete(`${this.API}/atleta/${idAtleta}`).subscribe({
      next: () => this.getAtletas(),
      error: (error) => console.error('Erro ao deletar atleta:', error),
    });
  }
}
