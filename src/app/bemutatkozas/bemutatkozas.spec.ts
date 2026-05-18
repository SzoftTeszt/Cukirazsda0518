import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bemutatkozas } from './bemutatkozas';

describe('Bemutatkozas', () => {
  let component: Bemutatkozas;
  let fixture: ComponentFixture<Bemutatkozas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bemutatkozas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bemutatkozas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
