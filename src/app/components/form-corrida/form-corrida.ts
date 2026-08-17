import { Component } from '@angular/core';
import { InputText } from '../input-text/input-text';
import { Corrida } from '../../types/Corrida';
import { FormsModule } from '@angular/forms';
import { CorridaService } from '../../services/corrida-service';

@Component({
  selector: 'app-form-corrida',
  imports: [InputText, FormsModule],
  templateUrl: './form-corrida.html',
  styleUrl: './form-corrida.css',
})
export class FormCorrida {
  formData: Corrida = {
    id: '',
    descricao: '',
    data: '',
    distancia: '',
  };

  constructor(private corridaService: CorridaService) {}

  onSubmit() {
    this.corridaService.createCorrida(this.formData);
    this.resetForm();
  }

  resetForm() {
    this.formData = {
      id: '',
      descricao: '',
      data: '',
      distancia: '',
    };
  }
}
