import { Component } from '@angular/core';
import { InputText } from '../input-text/input-text';
import { Atleta } from '../../types/Atleta';
import { FormsModule } from '@angular/forms';
import { AtletaService } from '../../services/atleta-service';

@Component({
  selector: 'app-form-atleta',
  imports: [FormsModule, InputText],
  templateUrl: './form-atleta.html',
  styleUrl: './form-atleta.css',
})
export class FormAtleta {
  formData: Atleta = {
    id: '',
    nome: '',
    cpf: '',
    sexo: '',
    cep: '',
    logradouro: '',
    numero: '',
    bairro: '',
    cidade: '',
    uf: '',
  };

  constructor(private atletaService: AtletaService) {}

  onSubmit() {
    this.atletaService.createAtletas(this.formData);
    console.table(this.atletaService.atletas());
    this.resetForm();
  }

  resetForm() {
    this.formData = {
      id: '',
      nome: '',
      cpf: '',
      sexo: '',
      cep: '',
      logradouro: '',
      numero: '',
      bairro: '',
      cidade: '',
      uf: '',
    };
  }
}
