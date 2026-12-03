import { Component } from '@angular/core';
import { Bai1 } from './bai1/bai1';
import { Bai2 } from './bai2/bai2';
import { Bai3 } from './bai3/bai3';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Bai1, Bai2, Bai3],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}