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

  createAtletas(newAtleta: Atleta) {
    this.http.post<Atleta>(`${this.API}/atleta`, newAtleta).subscribe({
      next: (data) => this.atletas.update((prevAtletas) => [...prevAtletas, data]),
      error: (error) => console.error('Error ao cadastrar atleta:', error),
    });
  }
}
