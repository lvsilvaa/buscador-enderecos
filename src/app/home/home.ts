import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CepAPI } from '../service/cep-api';
import { Enderecos } from '../home/end';
import { EnderecoService } from '../service/enderecos';
import { Validator } from '@angular/forms';
import { data } from 'autoprefixer';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule,],  
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit {

  form!: FormGroup;
  cep!: string;

  constructor(
    private fb: FormBuilder,
    private cepAPI: CepAPI,
    private endereco: EnderecoService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      cep: ['', Validators.required],
      logradouro: ['',Validators.required],
      bairro: ['',Validators.required],
      localidade: ['',Validators.required],
      estado: ['',Validators.required],
      pais: ['',Validators.required],
     
    });
  }

  buscarCep() {
    const cep = this.form.get('cep')?.value;
    

    if (!cep){
      console.log("CEP vazio");
      return;
    }

    console.log("Fiz a requisição", this.form);

    this.cepAPI.listarCep(cep).subscribe((end: Enderecos) => {
      this.form.patchValue({
        logradouro: end.logradouro,
        bairro: end.bairro,
        localidade: end.localidade,
        estado: end.estado,
        pais: "Brasil",
        
      });
    });
  }

salvar() {

  if (this.form.invalid) {
    alert("Preencha todos os campos antes de salvar.");
    this.form.markAllAsTouched();
    return;
  }

  const cep = this.form.get('cep')?.value;

  this.endereco.buscarPorCep(cep).subscribe((enderecosExistentes) => {
    
    if (enderecosExistentes.length > 0) {
      alert("Este CEP já está cadastrado! Não é possível salvar novamente.");
      return;
    }

    // Se não existir → salva
    const agora = new Date();
    const data = agora.toISOString().substring(0, 10);   // yyyy-mm-dd
    const hora = agora.toTimeString().substring(0, 8);   // HH:mm:ss

    // monta objeto final para salvar
    const endereco: Enderecos = {
      ...this.form.value,
      dataPesquisa: data,
      horaPesquisa: hora
    };


    this.endereco.save(endereco).subscribe({
      next: () => {
        alert("Endereço salvo com sucesso!");
        this.form.reset();
      },
      error: () => {
        alert("Erro ao salvar o endereço.");
      }
    });
  });
}

}
