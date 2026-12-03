import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bai3',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bai3.html',
  styleUrl: './bai3.css'
})
export class Bai3 {
  loaiPT: 'bac1' | 'bac2' = 'bac1';
  soA: number | null = null;
  soB: number | null = null;
  soC: number | null = null;

  nghiemX: string = '';
  nghiemX1: string = '';
  nghiemX2: string = '';

  doiLoaiPT(): void {
    this.nghiemX = '';
    this.nghiemX1 = '';
    this.nghiemX2 = '';
  }

  // Giải phương trình bậc 1: ax + b = 0
  tinhBac1(): void {
    if (this.soA === null || this.soB === null) {
      this.nghiemX = 'Vui lòng nhập đủ A và B';
      return;
    }

    const a = Number(this.soA);
    const b = Number(this.soB);

    if (a === 0) {
      if (b === 0) {
        this.nghiemX = 'Vô số nghiệm';
      } else {
        this.nghiemX = 'Vô nghiệm';
      }
    } else {
      const x = -b / a;
      if (Number.isInteger(x)) {
        this.nghiemX = x.toString();
      } else {
        this.nghiemX = x.toFixed(2);
      }
    }
  }

  // Giải phương trình bậc 2: ax² + bx + c = 0
  tinhBac2(): void {
    if (this.soA === null || this.soB === null || this.soC === null) {
      this.nghiemX1 = 'Nhập đủ A, B, C';
      this.nghiemX2 = '';
      return;
    }

    const a = Number(this.soA);
    const b = Number(this.soB);
    const c = Number(this.soC);

    // Trường hợp a = 0 -> trở thành phương trình bậc 1: bx + c = 0
    if (a === 0) {
      if (b === 0) {
        if (c === 0) {
          this.nghiemX1 = 'Vô số nghiệm';
        } else {
          this.nghiemX1 = 'Vô nghiệm';
        }
        this.nghiemX2 = '';
      } else {
        const x = -c / b;
        if (Number.isInteger(x)) {
          this.nghiemX1 = x.toString();
        } else {
          this.nghiemX1 = x.toFixed(2);
        }
        this.nghiemX2 = '';
      }
      return;
    }

    // Trường hợp a != 0 -> tính Delta
    const delta = b * b - 4 * a * c;

    if (delta < 0) {
      this.nghiemX1 = 'Vô nghiệm';
      this.nghiemX2 = 'Vô nghiệm';
    } else if (delta === 0) {
      const x = -b / (2 * a);
      let kq: string;
      if (Number.isInteger(x)) {
        kq = x.toString();
      } else {
        kq = x.toFixed(2);
      }
      this.nghiemX1 = kq;
      this.nghiemX2 = kq;
    } else {
      const x1 = (-b + Math.sqrt(delta)) / (2 * a);
      const x2 = (-b - Math.sqrt(delta)) / (2 * a);

      if (Number.isInteger(x1)) {
        this.nghiemX1 = x1.toString();
      } else {
        this.nghiemX1 = x1.toFixed(2);
      }

      if (Number.isInteger(x2)) {
        this.nghiemX2 = x2.toString();
      } else {
        this.nghiemX2 = x2.toFixed(2);
      }
    }
  }
}