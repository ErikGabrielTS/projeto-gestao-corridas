import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { InputText } from '../input-text/input-text';
import { Atleta } from '../../types/Atleta';
import { AtletaService } from '../../services/atleta-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-form-atleta',
  imports: [FormsModule, InputText],
  templateUrl: './form-atleta.html',
  styleUrl: './form-atleta.css',
})
export class FormAtleta {
  private route = inject(ActivatedRoute);
  private atletaService = inject(AtletaService);

  isEdit: boolean = false;

  formData = signal<Atleta>({
    id: '',
    nome: '',
    data_nascimento: '',
    cpf: '',
    sexo: '',
    cep: '',
    logradouro: '',
    numero: '',
    bairro: '',
    cidade: '',
    uf: '',
  });

  ngOnInit() {
    const idAtleta = this.route.snapshot.paramMap.get('id');

    if (idAtleta) {
      this.isEdit = true;

      this.atletaService.getAtletaById(idAtleta).subscribe({
        next: (data) => {
          this.formData.set(data);
        },
        error: (error) => {
          console.error('Erro ao buscar atleta:', error);
        },
      });
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.atletaService.updateAtleta(this.formData()).subscribe({
        next: () => {
          this.resetForm();
        },
        error: (error) => {
          console.error('Erro ao atualizar atleta:', error);
        },
      });
    } else {
      this.atletaService.createAtleta(this.formData()).subscribe({
        next: () => {
          this.resetForm();
        },
        error: (error) => {
          console.error('Erro ao cadastrar atleta:', error);
        },
      });
    }
  }

  resetForm() {
    this.formData.set({
      id: '',
      nome: '',
      data_nascimento: '',
      cpf: '',
      sexo: '',
      cep: '',
      logradouro: '',
      numero: '',
      bairro: '',
      cidade: '',
      uf: '',
    });

    this.isEdit = false;
  }
}
