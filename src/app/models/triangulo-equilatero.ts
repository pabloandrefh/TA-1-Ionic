/* Hereda de TrianguloEscaleno, recibe un solo parámetro (lado) en el constructor, se llama al constructor padre con super(). */
import { TrianguloEscaleno } from './triangulo-escaleno';

export class TrianguloEquilatero extends TrianguloEscaleno {

    constructor(ladoA: number) {
        super(ladoA, ladoA, ladoA);
    }

}