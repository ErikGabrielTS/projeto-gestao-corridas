import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { InputText } from '../input-text/input-text';
import { Atleta } from '../../types/Atleta';
import { FormsModule } from '@angular/forms';
import { AtletaService } from '../../services/atleta-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-form-atleta',
  imports: [FormsModule, InputText],
  templateUrl: './form-atleta.html',
  styleUrl: './form-atleta.css',
})
export class FormAtleta {
  private route = inject(ActivatedRoute);
  private atletaService = inject(AtletaService);
  private cdr = inject(ChangeDetectorRef);

  isEdit: boolean = false;
  formData: Atleta = {
    id: '',
    nome: '',
    dataNascimento: '',
    cpf: '',
    sexo: '',
    cep: '',
    logradouro: '',
    numero: '',
    bairro: '',
    cidade: '',
    uf: '',
  };

  ngOnInit() {
    const idAtleta = this.route.snapshot.paramMap.get('id');

    if (idAtleta) {
      this.isEdit = true;

      this.atletaService.getAtletaById(idAtleta).subscribe({
        next: (data) => {
          this.formData = { ...data };
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Erro ao buscar atleta:', error);
        },
      });
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.atletaService.updateAtleta(this.formData);
    } else {
      this.atletaService.createAtleta(this.formData);
    }

    this.isEdit = false;
    this.resetForm();
  }

  resetForm() {
    this.formData = {
      id: '',
      nome: '',
      dataNascimento: '',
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
