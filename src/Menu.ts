import * as readlineSync from "readline-sync";
import { Ebook } from "./model/ebook";
import { Fisico } from "./model/fisico";

export function main() {

    const meuEbook = Ebook.adicionarEbook(
        "O Pequeno Príncipe",
        "Antoine de Saint-Exupéry",
        1,
        29.90
    );

    while (true) {
        console.log("\n*****************************************************");
        console.log("                   BIBLIOTECA ATENA                  ");
        console.log("*****************************************************");
        console.log("1 - Adicionar Livro");
        console.log("2 - Listar todos os livros");
        console.log("3 - Buscar livro por título");
        console.log("4 - Atualizar Dados Estante");
        console.log("5 - Apagar livro");
        console.log("6 - Sair");
        const opcao = readlineSync.questionInt("Entre com a opção desejada: ");

        if (opcao === 6) {
            console.log("\nBIBLIOTECA ATENA - A cada livro, um novo universo!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\nAdicionar livro\n");
                break;
            case 2:
                console.log("\nListar todos os livros\n");
                meuEbook.visualizar();
                break;
                case 3:
                console.log("\n\nCBuscar livro por título\n\n");
                break;
            case 4:
                console.log("\n\nAtualizar Dados Estante\n\n");
                break;
            case 5:
                console.log("\n\nApagar livro\n\n");
                break;
            default:
                console.log("\nOpção Inválida!\n");
                break;
        }
    }
}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Emily Mangas de Oliveira");
    console.log("Generation Brasil - emily2mangas@gmail.com");
    console.log("https://github.com/Emy2mangas");
    console.log("*****************************************************");
}

main();
