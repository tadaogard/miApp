import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Circulo } from '../../models';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class CirculoComponent {
  radio: number = 0;
  resultado: number | null = null;
  mostrarResultado: boolean = false;

  calcularPerimetro(): void {
    const circulo = new Circulo(this.radio);
    this.resultado = Number(circulo.calcularPerimetro().toFixed(2));
    this.mostrarResultado = true;
  }

  limpiar(): void {
    this.radio = 0;
    this.resultado = null;
    this.mostrarResultado = false;
  }
}