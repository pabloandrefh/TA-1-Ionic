import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardHeader, IonCardTitle, IonInput, IonItem, IonCardSubtitle, IonCardContent, IonButton, IonText, IonImg } from '@ionic/angular';

import { Circulo } from '../../models/circulo';


@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    IonText,
    IonButton,
    IonCardContent,
    IonCardSubtitle,
    IonItem,
    IonInput,
    IonCardTitle,
    IonCardHeader,
    IonCard,
    FormsModule,
    IonImg
],
})
export class CirculoComponent {
  
  radio: number | null = null;
  perimetro: number | null = null;
  
  constructor() {}

  calcularPerimetro(): void {
    console.log(`Valor del radio ingresado: ${this.radio}`);
    if (this.radio !== null && this.radio > 0) {
      const circulo = new Circulo(this.radio);
      console.log(`Radio ingresado: ${this.radio}`); 
      this.perimetro = circulo.calcularPerimetro();
    } else {
      this.perimetro = null;
    }
  }
}
