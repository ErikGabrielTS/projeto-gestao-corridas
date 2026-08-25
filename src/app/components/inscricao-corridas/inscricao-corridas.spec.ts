import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InscricaoCorridas } from './inscricao-corridas';

describe('InscricaoCorridas', () => {
  let component: InscricaoCorridas;
  let fixture: ComponentFixture<InscricaoCorridas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscricaoCorridas],
    }).compileComponents();

    fixture = TestBed.createComponent(InscricaoCorridas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
