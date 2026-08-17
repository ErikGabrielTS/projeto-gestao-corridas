import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { AtletaService } from './atleta-service';

describe('AtletaService', () => {
  let service: AtletaService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(AtletaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should post a new athlete to the API on port 3001', () => {
    const atleta = {
      nome: 'João da Silva',
      cpf: '123.456.789-09',
      sexo: 'M' as const,
      cep: '12345-678',
      logradouro: 'Rua A',
      numero: '10',
      bairro: 'Centro',
      cidade: 'São Paulo',
      uf: 'SP',
    };

    service.createAtletas(atleta);

    const req = httpMock.expectOne('http://localhost:3001/atleta');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(atleta);

    req.flush({ ...atleta, id: '1' });
    expect(service.atletas().length).toBe(1);
    expect(service.atletas()[0].id).toBe('1');
  });
});
