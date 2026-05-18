import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Italok } from './italok';

describe('Italok', () => {
  let component: Italok;
  let fixture: ComponentFixture<Italok>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Italok]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Italok);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
