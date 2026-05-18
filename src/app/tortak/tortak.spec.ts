import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tortak } from './tortak';

describe('Tortak', () => {
  let component: Tortak;
  let fixture: ComponentFixture<Tortak>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tortak]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tortak);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
