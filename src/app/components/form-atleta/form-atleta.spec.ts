import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAtleta } from './form-atleta';

describe('FormAtleta', () => {
  let component: FormAtleta;
  let fixture: ComponentFixture<FormAtleta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAtleta],
    }).compileComponents();

    fixture = TestBed.createComponent(FormAtleta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
