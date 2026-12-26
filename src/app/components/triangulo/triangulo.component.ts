import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonInput, IonButton, IonText, IonImg } from '@ionic/angular';
import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  standalone: true,
  styleUrls: ['./triangulo.component.scss'],
  imports: [
    ReactiveFormsModule,
    IonButton,
    IonInput,
    IonItem,
    IonCardContent,
    IonCardTitle,
    IonCardHeader,
    IonCard,
    IonText,
    IonImg
],
})
export class TrianguloComponent {

  perimetro: number | null = null;

  // Inyectar FormBuilder usando la función inject, ya no es necesario usar el constructor para inyectar dependencias
  private fb = inject(FormBuilder);

  formulario: FormGroup = this.fb.group({
    ladoA: ['', [Validators.required ]],
    ladoB: ['', [Validators.required ]],
    ladoC: ['', [Validators.required ]]
  });

  calcularPerimetro(): void {
    if (this.formulario.valid) {
      const ladoA = this.formulario.get('ladoA')?.value;
      const ladoB = this.formulario.get('ladoB')?.value;
      const ladoC = this.formulario.get('ladoC')?.value; 
      
      const trianguloEscaleno = new TrianguloEscaleno(ladoA, ladoB, ladoC);
      this.perimetro = trianguloEscaleno.calcularPerimetro();
    } else {
      this.perimetro = null;
      // alert('Por favor, complete todos los campos correctamente.');
    }
  }
}

