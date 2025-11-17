import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CepAPI } from '../service/cep-api';
import { Enderecos } from '../home/end';
import { EnderecoService } from '../service/enderecos';

@Component(
  {
    selector: 'app-home',
    standalone: true,
    imports: [FormsModule, ReactiveFormsModule,],  
    templateUrl: './home.html',
    styleUrls: ['./home.scss']
  })
export class HomeComponent implements OnInit {

  form!: FormGroup;
  cep!: string;
  mostrarCampos: boolean = false

  constructor(
    private fb: FormBuilder,
    private cepAPI: CepAPI,
    private endereco: EnderecoService
  ){}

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
  showSnack = false;
  messageSnack = '';

showSnackbar(msg: string) {
  this.messageSnack = msg;
  this.showSnack = true;

  setTimeout(() => {
    this.showSnack = false;
  }, 5000);
}

  mensagemErroCep = '';

  //Implementação do Botão Buscar do formulario

buscarCep() {
  const cep = this.form.get('cep')?.value;

  if (!cep) {
    this.showSnackbar("Digite um CEP válido")
    return;
  }

  this.showSnackbar ("");
  this.mostrarCampos = false; // garante que campos fiquem ocultos até validar

  this.cepAPI.listarCep(cep).subscribe({
    next: (end: Enderecos) => {

      // Se a API retornar vazio ou inválido → CEP não encontrado
      if (!end || !end.cep) {
        this.showSnackbar("CEP não encontrado.");
        this.mostrarCampos = false;
        return;
      }

      // sucesso → libera os campos e preenche
      this.mostrarCampos = true;

      this.form.patchValue({
        logradouro: end.logradouro,
        bairro: end.bairro,
        localidade: end.localidade,
        estado: end.estado,
        pais: "Brasil",
      });
    },

    error: () => {
      this.showSnackbar("Erro ao consultar CEP. Verifique e tente novamente.");
      this.mostrarCampos = false;
    }
  });
}

// Implementação do Botão Salvar no formulario 
salvar() {

  if (this.form.invalid) {
    this.showSnackbar("Preencha todos os campos antes de salvar.");
    this.form.markAllAsTouched();
    return;
  }

  const cep = this.form.get('cep')?.value;

  this.endereco.buscarPorCep(cep).subscribe((enderecosExistentes) => {
    
    if (enderecosExistentes.length > 0) {
      this.showSnackbar("Este CEP já está cadastrado! Não é possível salvar novamente.");
      return;
    }

    // implementando data e Hora
    const agora = new Date();
    const data = agora.toISOString().substring(0, 10);   
    const hora = agora.toTimeString().substring(0, 8);   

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
        this.mostrarCampos= false;
      },
      error: () => {
        this.showSnackbar("Erro ao salvar o endereço.");
      }
    });
  });
  
}

}
