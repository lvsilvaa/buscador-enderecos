import { Data } from "@angular/router";

export class Enderecos {
    id!: number;
     cep!: string;
    logradouro!: string;
    bairro!: string;
    localidade!: string;
    estado!: string;
    pais: string = "Brasil";
    dataPesquisa?: string;
    horaPesquisa?: string;
   

}