import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaAtletas } from './lista-atletas';

describe('ListaAtletas', () => {
  let component: ListaAtletas;
  let fixture: ComponentFixture<ListaAtletas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaAtletas],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaAtletas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
