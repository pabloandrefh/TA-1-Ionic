/* ### Detalles clave de la implementación:
* **`FiguraGeometrica`**: Al estar en cursiva en el diagrama, se define como una clase abstracta (`abstract class`) y su método `calcularPerimetro()` como un método abstracto que las subclases deben implementar.
 */
export abstract class FiguraGeometrica {
    private _nombre: string;

    constructor(nombre: string) {
        this._nombre = nombre;
    }

    abstract calcularPerimetro(): number;
}

