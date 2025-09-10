export class Estante {

    private _titulo: string;
    private _autor: string;
    private _tipo: number;
    private _valor: number;

    constructor(titulo: string, autor: string, tipo: number, valor: number) {
        this._titulo = titulo;
        this._autor = autor;
        this._tipo = tipo;
        this._valor = valor;
    }

    public get titulo() {
        return this._titulo;
    }

    public set titulo(titulo: string) {
        this._titulo = titulo;
    }

    public get autor() {
        return this._autor;
    }

    public set autor(autor: string) {
        this._autor = autor;
    }

    public get tipo() {
        return this._tipo;
    }

    public set tipo(tipo: number) {
        this._tipo = tipo;
    }

    public get valor() {
        return this._valor;
    }

    public set valor(valor: number) {
        this._valor = valor;
    }
    

     public visualizar(): void {

        let tipo: string = "";

        switch (this._tipo) {
            case 1:
                tipo = "ebook";
                break;
            case 2:
                tipo = "fisico";
                break;
        }

        console.log("\n\n*****************************************************");
        console.log("Dados da Conta:");
        console.log("*****************************************************");
        console.log("Titulo do livro: " + this._titulo);
        console.log("Autor: " + this._autor);
        console.log("Tipo de livro: " + tipo);
        console.log("Valor do livro: " + this._valor.toFixed(2));

    }
}