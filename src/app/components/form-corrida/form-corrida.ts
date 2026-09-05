import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { InputText } from '../input-text/input-text';
import { Corrida } from '../../types/Corrida';
import { CorridaService } from '../../services/corrida-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-form-corrida',
  imports: [InputText, FormsModule],
  templateUrl: './form-corrida.html',
  styleUrl: './form-corrida.css',
})
export class FormCorrida {
  private route = inject(ActivatedRoute);
  private corridaService = inject(CorridaService);

  isEdit: boolean = false;
  errorDistance: boolean = false;
  formData = signal<Corrida>({
    id: undefined,
    descricao: '',
    data: '',
    distancia_5km: false,
    distancia_10km: false,
    distancia_25km: false,
  });

  ngOnInit() {
    const idCorrida = this.route.snapshot.paramMap.get('id');

    if (idCorrida) {
      this.isEdit = true;

      this.corridaService.getCorridaById(idCorrida).subscribe({
        next: (data) => {
          this.formData.set(data);
        },
        error: (error) => {
          console.error('Erro ao buscar corrida:', error);
        },
      });
    }
  }

  onSubmit() {
    const isAnyDistanceSelected =
      this.formData().distancia_5km ||
      this.formData().distancia_10km ||
      this.formData().distancia_25km;

    if (!isAnyDistanceSelected) {
      this.errorDistance = true;
      return;
    }

    this.errorDistance = false;

    if (this.isEdit) {
      this.corridaService.updateCorrida(this.formData()).subscribe({
        next: () => {
          this.resetForm();
        },
        error: (error) => {
          console.error('Erro ao atualizar corrida:', error);
        },
      });
    } else {
      this.corridaService.createCorrida(this.formData()).subscribe({
        next: () => {
          this.resetForm();
        },
        error: (error) => {
          console.error('Erro ao cadastrar corrida:', error);
        },
      });
    }
  }

  resetForm() {
    this.formData.set({
      id: undefined,
      descricao: '',
      data: '',
      distancia_5km: false,
      distancia_10km: false,
      distancia_25km: false,
    });

    this.isEdit = false;
  }
}
