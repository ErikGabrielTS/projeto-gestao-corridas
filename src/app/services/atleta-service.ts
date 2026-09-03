import { Injectable, signal } from '@angular/core';
import { Atleta } from '../types/Atleta';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AtletaService {
  API: string = 'http://localhost:3000';

  atletas = signal<Atleta[]>([]);

  constructor(private http: HttpClient) {}

  getAtletas(): Observable<Atleta[]> {
    return this.http.get<Atleta[]>(`${this.API}/atleta`);
  }

  getAtletaById(idAtleta: string): Observable<Atleta> {
    return this.http.get<Atleta>(`${this.API}/atleta/${idAtleta}`);
  }

  createAtleta(newAtleta: Atleta): Observable<Atleta> {
    return this.http.post<Atleta>(`${this.API}/atleta`, newAtleta);
  }

  updateAtleta(atleta: Atleta): Observable<Atleta> {
    return this.http.put<Atleta>(`${this.API}/atleta/${atleta.id}`, atleta);
  }

  deleteAtleta(idAtleta: string): Observable<void> {
    return this.http.delete<void>(`${this.API}/atleta/${idAtleta}`);
  }
}
