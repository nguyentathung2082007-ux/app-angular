import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bai2 } from './bai2';

describe('Bai2', () => {
  let component: Bai2;
  let fixture: ComponentFixture<Bai2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bai2],
    }).compileComponents();

    fixture = TestBed.createComponent(Bai2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
