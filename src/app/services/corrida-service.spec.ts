import { TestBed } from '@angular/core/testing';

import { CorridaService } from './corrida-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { Corrida } from '../types/Corrida';

describe('CorridaService', () => {
  let service: CorridaService;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [CorridaService, provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    service = TestBed.inject(CorridaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deveria retornar uma lista de corridas', () => {
    const corridasMock: Corrida[] = [
      {
        id: '1',
        descricao: 'Corrida de Aracaju',
        data: '2026-09-10',
        distancia5km: true,
        distancia10km: true,
        distancia25km: false,
      },
      {
        id: '2',
        descricao: 'Corrida Sergipe',
        data: '2026-09-15',
        distancia5km: true,
        distancia10km: false,
        distancia25km: true,
      },
    ];
    service.getCorridas().subscribe((corridas) => {
      expect(corridas.length).toBe(2);
      expect(corridas).toEqual(corridasMock);
    });
    const req = httpMock.expectOne('http://localhost:3000/corrida');
    expect(req.request.method).toBe('GET');
    req.flush(corridasMock);
  });

  it('deveria retornar uma corrida pelo ID', () => {
    const corridaMock: Corrida = {
      id: '1',
      descricao: 'Corrida de Aracaju',
      data: '2026-09-10',
      distancia5km: true,
      distancia10km: true,
      distancia25km: false,
    };
    service.getCorridaById('1').subscribe((corrida) => {
      expect(corrida).toEqual(corridaMock);
    });
    const req = httpMock.expectOne('http://localhost:3000/corrida/1');
    expect(req.request.method).toBe('GET');
    req.flush(corridaMock);
  });

  it('deveria criar uma corrida', () => {
    const novaCorrida: Corrida = {
      descricao: 'Corrida Primavera',
      data: '2026-09-20',
      distancia5km: true,
      distancia10km: false,
      distancia25km: false,
    };
    service.createCorrida(novaCorrida).subscribe((corrida) => {
      expect(corrida).toEqual(novaCorrida);
    });
    const req = httpMock.expectOne('http://localhost:3000/corrida');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(novaCorrida);
    req.flush(novaCorrida);
  });

  it('deveria atualizar uma corrida', () => {
    const corrida: Corrida = {
      id: '1',
      descricao: 'Corrida de Aracaju Atualizada',
      data: '2026-09-25',
      distancia5km: true,
      distancia10km: true,
      distancia25km: true,
    };
    service.updateCorrida(corrida).subscribe((corridaAtualizada) => {
      expect(corridaAtualizada).toEqual(corrida);
    });
    const req = httpMock.expectOne('http://localhost:3000/corrida/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(corrida);
    req.flush(corrida);
  });

  it('deveria deletar uma corrida', () => {
    service.deleteCorrida('1').subscribe();
    const req = httpMock.expectOne('http://localhost:3000/corrida/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
