import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { CorridaService } from '../../services/corrida-service';
import { Corrida } from '../../types/Corrida';

@Component({
  selector: 'app-lista-corridas',
  imports: [],
  templateUrl: './lista-corridas.html',
  styleUrl: './lista-corridas.css',
})
export class ListaCorridas {
  private corridaService = inject(CorridaService);
  private router = inject(Router);

  corridas = signal<Corrida[]>([]);

  ngOnInit() {
    this.corridaService.getCorridas().subscribe({
      next: (data) => {
        this.corridas.set(data);
      },
      error: (error) => {
        console.error('Erro ao buscar corridas:', error);
      },
    });
  }

  deleteCorrida(idCorrida: string | undefined) {
    if (!idCorrida) return;

    this.corridaService.deleteCorrida(idCorrida).subscribe({
      next: () => {
        this.corridas.update((corridas) => corridas.filter((corrida) => corrida.id !== idCorrida));
      },
      error: (error) => {
        console.error('Erro ao deletar corrida:', error);
      },
    });
  }

  updateCorrida(idCorrida: string | undefined) {
    if (!idCorrida) return;

    this.router.navigate(['/edita-corrida', idCorrida]);
  }
}
