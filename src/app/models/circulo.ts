/* Hereda de FiguraGeometrica, recibe radio como parámetro en el constructor, se llama al al constructor padre con super(). */
import { FiguraGeometrica } from './figura-geometrica';

export class Circulo extends FiguraGeometrica {
    private _radio: number;

    constructor(radio: number) {
        super("Círculo");
        this._radio = radio;
    }

    override calcularPerimetro(): number {
        console.log(`Calculando el perímetro del círculo con radio ${this._radio}`);
        return 2 * Math.PI * this._radio;
    }
}