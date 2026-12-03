import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bai1',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bai1.html',
  styleUrl: './bai1.css'
})
export class Bai1 {
  soA: number | null = null;
  soB: number | null = null;
  soC: number | null = null;

  get max(): number | string {
    const danhSachSo = [this.soA, this.soB, this.soC]
      .filter((val): val is number => val !== null && val !== undefined && (val as any) !== '');
    if (danhSachSo.length === 0) return '';
    return Math.max(...danhSachSo);
  }
}