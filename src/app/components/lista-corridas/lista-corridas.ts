import { Component, inject } from '@angular/core';
import { CorridaService } from '../../services/corrida-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lista-corridas',
  imports: [],
  templateUrl: './lista-corridas.html',
  styleUrl: './lista-corridas.css',
})
export class ListaCorridas {
  private corridaService = inject(CorridaService);
  private router = inject(Router);

  corridas = this.corridaService.corridas;

  ngOnInit() {
    this.corridaService.getCorridas();
  }

  deleteCorrida(idCorrida: string | undefined) {
    if (!idCorrida) return;

    this.corridaService.deleteCorrida(idCorrida);
  }

  updateCorrida(idCorrida: string | undefined) {
    if (!idCorrida) return;

    this.router.navigate(['/cadastro-corrida', idCorrida]);
  }
}
