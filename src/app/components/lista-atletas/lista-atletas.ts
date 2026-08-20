import { Component, inject } from '@angular/core';
import { AtletaService } from '../../services/atleta-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lista-atletas',
  imports: [],
  templateUrl: './lista-atletas.html',
  styleUrl: './lista-atletas.css',
})
export class ListaAtletas {
  private atletaService = inject(AtletaService);
  private router = inject(Router);

  atletas = this.atletaService.atletas;

  ngOnInit() {
    this.atletaService.getAtletas();
  }

  deleteAtleta(idAtleta: string | undefined) {
    if (!idAtleta) return;

    this.atletaService.deleteAtleta(idAtleta);
  }

  updateAtleta(idAtleta: string | undefined) {
    if (!idAtleta) return;

    this.router.navigate(['/cadastro-atleta', idAtleta]);
  }
}
