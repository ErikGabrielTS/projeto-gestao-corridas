import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { InputText } from '../input-text/input-text';
import { Corrida } from '../../types/Corrida';
import { FormsModule } from '@angular/forms';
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
  private cdr = inject(ChangeDetectorRef);

  isEdit: boolean = false;
  formData: Corrida = {
    id: '',
    descricao: '',
    data: '',
    distancia5km: false,
    distancia10km: false,
    distancia25km: false,
  };

  ngOnInit() {
    const idCorrida = this.route.snapshot.paramMap.get('id');

    if (idCorrida) {
      this.isEdit = true;

      this.corridaService.getCorridaById(idCorrida).subscribe({
        next: (data) => {
          this.formData = { ...data };
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Erro ao buscar corrida:', error);
        },
      });
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.corridaService.updateCorrida(this.formData);
    } else {
      this.corridaService.createCorrida(this.formData);
    }

    this.isEdit = false;
    this.resetForm();
  }

  resetForm() {
    this.formData = {
      id: '',
      descricao: '',
      data: '',
      distancia5km: false,
      distancia10km: false,
      distancia25km: false,
    };
  }
}
