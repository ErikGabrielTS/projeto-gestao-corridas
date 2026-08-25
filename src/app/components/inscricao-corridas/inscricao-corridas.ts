import { Component, inject } from '@angular/core';
import { CorridaService } from '../../services/corrida-service';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-inscricao-corridas',
  imports: [DatePipe],
  templateUrl: './inscricao-corridas.html',
  styleUrl: './inscricao-corridas.css',
})
export class InscricaoCorridas {
  private corridaService = inject(CorridaService);
  private router = inject(Router);

  corridas = this.corridaService.corridas;

  ngOnInit() {
    this.corridaService.getCorridas();
  }

  onSubscribe(idCorrida: string | undefined) {
    if (!idCorrida) return;

    this.router.navigate(['/inscricao', idCorrida]);
  }
}
