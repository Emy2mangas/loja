import { Estante } from "./estante";

export class Fisico extends Estante {

    constructor(titulo: string, autor: string, tipo: number, valor: number) {
        super(titulo, autor, tipo, valor);
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Valor do livro físico: " + this.valor.toFixed(2));
    }

    // Método static para criar um novo livro físico
    public static adicionarFisico(titulo: string, autor: string, tipo: number, valor: number): Fisico {
        return new Fisico(titulo, autor, tipo, valor);
    }
}
