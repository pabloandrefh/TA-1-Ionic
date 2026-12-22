import { FiguraGeometrica } from './figura-geometrica';

export class TrianguloEscaleno extends FiguraGeometrica {
    private _ladoA: number;
    private _ladoB: number;
    private _ladoC: number;


    constructor(ladoA: number, ladoB: number, ladoC: number) {
        super("Triángulo Escaleno");
        this._ladoA = ladoA;
        this._ladoB = ladoB;
        this._ladoC = ladoC;
    }

    override calcularPerimetro(): number {
        return this._ladoA + this._ladoB + this._ladoC;
    }
}