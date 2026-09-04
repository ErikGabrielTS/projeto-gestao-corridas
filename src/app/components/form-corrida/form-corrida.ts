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
    id: '',
    descricao: '',
    data: '',
    distancia5km: false,
    distancia10km: false,
    distancia25km: false,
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
      this.formData().distancia5km ||
      this.formData().distancia10km ||
      this.formData().distancia25km;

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
      id: '',
      descricao: '',
      data: '',
      distancia5km: false,
      distancia10km: false,
      distancia25km: false,
    });

    this.isEdit = false;
  }
}
