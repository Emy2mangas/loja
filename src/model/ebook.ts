import { Estante } from "./estante";

export class Ebook extends Estante {

    constructor(titulo: string, autor: string, tipo: number, valor: number) {
        super(titulo, autor, tipo, valor);
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Valor do ebook: " + this.valor.toFixed(2));
    }

   // Método para criar um novo Ebook
   
    public static adicionarEbook(titulo: string, autor: string, tipo: number, valor: number): Ebook {
        return new Ebook(titulo, autor, tipo, valor);
    }
}

