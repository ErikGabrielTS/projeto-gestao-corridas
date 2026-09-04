import { Component, inject, signal } from '@angular/core';
import { AtletaService } from '../../services/atleta-service';
import { Router } from '@angular/router';
import { IdadePipe } from '../../pipes/idade-pipe';
import { Atleta } from '../../types/Atleta';

@Component({
  selector: 'app-lista-atletas',
  imports: [IdadePipe],
  templateUrl: './lista-atletas.html',
  styleUrl: './lista-atletas.css',
})
export class ListaAtletas {
  private atletaService = inject(AtletaService);
  private router = inject(Router);

  atletas = signal<Atleta[]>([]);

  ngOnInit() {
    this.atletaService.getAtletas().subscribe({
      next: (atletas) => {
        this.atletas.set(atletas);
      },
      error: (error) => {
        console.error('Erro ao buscar atletas:', error);
      },
    });
  }

  deleteAtleta(idAtleta: string | undefined) {
    if (!idAtleta) return;

    this.atletaService.deleteAtleta(idAtleta).subscribe({
      next: () => {
        this.atletas.update((atletas) => atletas.filter((atleta) => atleta.id !== idAtleta));
      },
      error: (error) => {
        console.error('Erro ao deletar atleta:', error);
      },
    });
  }

  updateAtleta(idAtleta: string | undefined) {
    if (!idAtleta) return;

    this.router.navigate(['/edita-atleta', idAtleta]);
  }
}
