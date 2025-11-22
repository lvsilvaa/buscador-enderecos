import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Enderecos } from '../home/end';

@Injectable({
  providedIn: 'root',
})
export class EnderecoService {

  private apiURL = "https://buscador-enderecos.onrender.com/enderecos" // ou sua API real

  constructor(private http: HttpClient) { }

  buscarPorCep(cep: string): Observable<Enderecos[]> {
  return this.http.get<Enderecos[]>(`${this.apiURL}?cep=${cep}`)
}
  save(endereco: Enderecos): Observable<Enderecos> {
    return this.http.post<Enderecos>(this.apiURL, endereco);
  }
}
