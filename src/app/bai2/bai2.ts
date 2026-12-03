import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bai2',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bai2.html',
  styleUrl: './bai2.css'
})
export class Bai2 {
  soA: number | null = null;
  soB: number | null = null;
  soC: number | null = null;

  get tangDan(): string {
    const danhSachSo = [this.soA, this.soB, this.soC]
      .filter((val): val is number => val !== null && val !== undefined && (val as any) !== '');
    if (danhSachSo.length === 0) return '';
    return [...danhSachSo].sort((a, b) => a - b).join(' ');
  }
}