import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sutemenyek } from './sutemenyek';

describe('Sutemenyek', () => {
  let component: Sutemenyek;
  let fixture: ComponentFixture<Sutemenyek>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sutemenyek]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sutemenyek);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
