import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TrianguloEscaleno } from '../../models';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class TrianguloComponent {
  lado1: number = 0;
  lado2: number = 0;
  lado3: number = 0;
  resultado: number | null = null;
  mostrarResultado: boolean = false;

  calcularPerimetro(): void {
    const triangulo = new TrianguloEscaleno(this.lado1, this.lado2, this.lado3);
    this.resultado = Number(triangulo.calcularPerimetro().toFixed(2));
    this.mostrarResultado = true;
  }

  limpiar(): void {
    this.lado1 = 0;
    this.lado2 = 0;
    this.lado3 = 0;
    this.resultado = null;
    this.mostrarResultado = false;
  }
}