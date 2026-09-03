import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { AtletaService } from './atleta-service';
import { provideHttpClient } from '@angular/common/http';
import { Atleta } from '../types/Atleta';

describe('AtletaService', () => {
  let atletaService: AtletaService;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [AtletaService, provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    atletaService = TestBed.inject(AtletaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deveria retornar uma lista de atletas', () => {
    const atletasMock: Atleta[] = [
      {
        id: '1',
        nome: 'Rute',
        dataNascimento: '1980-02-12',
        cpf: '78945612300',
        sexo: 'F',
        cep: '49001456',
        logradouro: 'Rua Capela',
        numero: '200',
        bairro: 'Centro',
        cidade: 'Aracaju',
        uf: 'SE',
      },
      {
        id: '2',
        nome: 'Maria',
        dataNascimento: '1980-02-12',
        cpf: '78945612300',
        sexo: 'F',
        cep: '49001456',
        logradouro: 'Rua Capela',
        numero: '200',
        bairro: 'Centro',
        cidade: 'Aracaju',
        uf: 'SE',
      },
    ];

    atletaService.getAtletas().subscribe((atletas) => {
      expect(atletas.length).toBe(2);
      expect(atletas).toEqual(atletasMock);
    });

    const req = httpMock.expectOne('http://localhost:3000/atleta');
    expect(req.request.method).toBe('GET');
    req.flush(atletasMock);
  });

  it('deveria retornar um atleta pelo ID', () => {
    const atletaMock: Atleta = {
      id: '1',
      nome: 'Rute',
      dataNascimento: '1980-02-12',
      cpf: '78945612300',
      sexo: 'F',
      cep: '49001456',
      logradouro: 'Rua Capela',
      numero: '200',
      bairro: 'Centro',
      cidade: 'Aracaju',
      uf: 'SE',
    };

    atletaService.getAtletaById('1').subscribe((atleta) => {
      expect(atleta).toEqual(atletaMock);
    });

    const req = httpMock.expectOne('http://localhost:3000/atleta/1');

    expect(req.request.method).toBe('GET');

    req.flush(atletaMock);
  });

  it('deveria criar um atleta', () => {
    const novoAtleta: Atleta = {
      id: '3',
      nome: 'João',
      dataNascimento: '1990-05-10',
      cpf: '12345678900',
      sexo: 'M',
      cep: '49001456',
      logradouro: 'Rua Capela',
      numero: '100',
      bairro: 'Centro',
      cidade: 'Aracaju',
      uf: 'SE',
    };

    atletaService.createAtleta(novoAtleta).subscribe((atleta) => {
      expect(atleta).toEqual(novoAtleta);
    });

    const req = httpMock.expectOne('http://localhost:3000/atleta');

    expect(req.request.method).toBe('POST');

    expect(req.request.body).toEqual(novoAtleta);

    req.flush(novoAtleta);
  });

  it('deveria atualizar um atleta', () => {
    const atleta: Atleta = {
      id: '1',
      nome: 'Rute Atualizada',
      dataNascimento: '1980-02-12',
      cpf: '78945612300',
      sexo: 'F',
      cep: '49001456',
      logradouro: 'Rua Capela',
      numero: '200',
      bairro: 'Centro',
      cidade: 'Aracaju',
      uf: 'SE',
    };

    atletaService.updateAtleta(atleta).subscribe((atletaAtualizado) => {
      expect(atletaAtualizado).toEqual(atleta);
    });

    const req = httpMock.expectOne('http://localhost:3000/atleta/1');

    expect(req.request.method).toBe('PUT');

    expect(req.request.body).toEqual(atleta);

    req.flush(atleta);
  });

  it('deveria deletar um atleta', () => {
    atletaService.deleteAtleta('1').subscribe((resposta) => {
      expect(resposta).toBeNull();
    });

    const req = httpMock.expectOne('http://localhost:3000/atleta/1');

    expect(req.request.method).toBe('DELETE');

    req.flush(null);
  });
});
