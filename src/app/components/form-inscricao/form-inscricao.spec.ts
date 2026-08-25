import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormInscricao } from './form-inscricao';

describe('FormInscricao', () => {
  let component: FormInscricao;
  let fixture: ComponentFixture<FormInscricao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormInscricao],
    }).compileComponents();

    fixture = TestBed.createComponent(FormInscricao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
