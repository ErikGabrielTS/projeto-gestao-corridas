import { Component, inject } from '@angular/core';
import { Inscricao } from '../../types/Inscricao';
import { AtletaService } from '../../services/atleta-service';
import { CorridaService } from '../../services/corrida-service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-form-inscricao',
  imports: [FormsModule],
  templateUrl: './form-inscricao.html',
  styleUrl: './form-inscricao.css',
})
export class FormInscricao {
  private atletaService = inject(AtletaService);
  private corridaService = inject(CorridaService);
  private route = inject(ActivatedRoute);

  corridas = this.corridaService.corridas;
  atletas = this.atletaService.atletas;
  formData: Inscricao = {
    id: '',
    atleta: null,
    corrida: null,
    valor: 89.9,
    isAtiva: false,
  };

  ngOnInit() {
    this.atletaService.getAtletas();
    this.corridaService.getCorridas();

    const idCorrida = this.route.snapshot.paramMap.get('id');

    if (idCorrida) {
      const corridaSelecionada = this.corridas().find((corrida) => corrida.id === idCorrida);

      if (!corridaSelecionada) return;

      this.formData = { ...this.formData, corrida: corridaSelecionada };
    }
  }

  onSubmit() {}
}
