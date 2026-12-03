import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bai3 } from './bai3';

describe('Bai3', () => {
  let component: Bai3;
  let fixture: ComponentFixture<Bai3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bai3],
    }).compileComponents();

    fixture = TestBed.createComponent(Bai3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
