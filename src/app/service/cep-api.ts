import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Enderecos } from '../home/end';

@Injectable({
  providedIn: 'root',
})
export class CepAPI {

  baseURL = 'https://viacep.com.br/ws/';

  constructor(private http: HttpClient) {}

  listarCep(cep: CepAPI): Observable<Enderecos> {
    return this.http.get<Enderecos>(`${this.baseURL}${cep}/json/`);
  }
}