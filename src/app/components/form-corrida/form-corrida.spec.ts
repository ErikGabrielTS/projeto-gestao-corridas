import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCorrida } from './form-corrida';

describe('FormCorrida', () => {
  let component: FormCorrida;
  let fixture: ComponentFixture<FormCorrida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCorrida],
    }).compileComponents();

    fixture = TestBed.createComponent(FormCorrida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
