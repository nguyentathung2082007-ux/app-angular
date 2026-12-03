import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bai1 } from './bai1';

describe('Bai1', () => {
  let component: Bai1;
  let fixture: ComponentFixture<Bai1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bai1],
    }).compileComponents();

    fixture = TestBed.createComponent(Bai1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
