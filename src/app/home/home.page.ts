import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IonSelect, IonItem, IonSelectOption, IonTitle, IonToolbar, IonHeader, IonContent } from '@ionic/angular';

import { CirculoComponent } from '../components/circulo/circulo.component';
import { TrianguloComponent } from '../components/triangulo/triangulo.component';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonHeader, IonItem, IonSelect, IonSelectOption, IonToolbar, CirculoComponent, TrianguloComponent, CommonModule],
})
export class HomePage {
  /// creo una variable para almacenar la figura seleccionada
  figuraSeleccionada: string = '';


  constructor() {}

  onFiguraChange(event: any): void {
    // const selectedFigura = event.detail.value;
    this.figuraSeleccionada = event.detail.value;

  }      

}
