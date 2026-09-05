import { Injectable, signal } from '@angular/core';
import { Atleta } from '../types/Atleta';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AtletaService {
  apiUrl: string = environment.apiUrl;

  atletas = signal<Atleta[]>([]);

  constructor(private http: HttpClient) {}

  getAtletas(): Observable<Atleta[]> {
    return this.http.get<Atleta[]>(`${this.apiUrl}/atleta`);
  }

  getAtletaById(idAtleta: string): Observable<Atleta> {
    return this.http.get<Atleta>(`${this.apiUrl}/atleta/${idAtleta}`);
  }

  createAtleta(newAtleta: Atleta): Observable<Atleta> {
    return this.http.post<Atleta>(`${this.apiUrl}/atleta`, newAtleta);
  }

  updateAtleta(atleta: Atleta): Observable<Atleta> {
    return this.http.put<Atleta>(`${this.apiUrl}/atleta/${atleta.id}`, atleta);
  }

  deleteAtleta(idAtleta: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/atleta/${idAtleta}`);
  }
}
