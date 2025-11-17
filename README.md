Projeto Endereços App — Angular + Tailwind + API Local


Aplicação desenvolvida em Angular para consulta e cadastro de endereços utilizando API externa (ViaCEP) e API local com JSON Server.
O projeto inclui validação, preenchimento automático dos campos e persistência dos dados.


Tecnologias Utilizadas

- Angular

- TypeScript

- TailwindCSS

- JSON Server (API local)

- RxJS

- ViaCEP API


Estrutura de Pastas do Projeto

enderecos-app/
│
├── src/
│   └── app/
│       ├── home/
│       │   ├── home.ts
│       │   ├── home.html
│       │   ├── home.scss
│       │   └── end.ts        # Classe de endereços
│       │
│       └── service/
│           ├── cep-api.ts    # API externa ViaCEP
│           └── enderecos.ts  # Service da API local (JSON Server)
│
├── api/
│   └── db.json               # Banco de dados local
│


Comandos utilizados no PowerShell

1. Criar o projeto Angular
ng new enderecos-app

2. Instalar tailwindcss
npm install --save tailwindcss@3.4.17

3. Inicializar o tailwindcss
npm tailwindcss init
(Após instalar, Tailwind foi configurado dentro do projeto Angular, tailwind.config.js e styles.scss)
 
4. Instalar o server
npm install --save-dev server
(Após foi criada uma pasta com o nome de Api na raiz e o arquivo JSON (db.json) e foi configurado no package.json)

5. Rodar o servidor
npm run server
Endereço da API local = ("http://localhost:3000/enderecos")

6. Rodar a aplicação
ng serve

7. URL da aplicação Angular
http://localhost:4200/


APIs Utilizadas

✔️ ViaCEP (consulta de CEP)
Arquivo: src/app/service/cep-api.ts
https://viacep.com.br/ws/{CEP}/json/


✔️ API local com JSON Server
Arquivo: src/app/service/enderecos.ts
http://localhost:3000/enderecos


Funcionalidades do Sistema


⦁	Consulta automática do endereço via ViaCEP

⦁	Exibição dos campos somente após a busca

⦁	Validação de CEP inexistente

⦁	adastro dos endereços no JSON Server

⦁	Impede cadastro duplicado (CEP já salvo)

⦁	Salva data e hora da consulta



Como Rodar o Projeto

1.	Instale as dependências - npm install

2.	Inicie o servidor Json - npm run server

3.	Inicie a aplicação Angular - ng serve

4.	acesse o navegador - http://localhost:4200/



Fluxo da Aplicação

1.	O usuário digita o CEP

2. O Angular valida o campo

3. Ao clicar em Buscar, a API ViaCEP é consultada

4. Os campos de endereço são preenchidos automaticamente

5. Os campos aparecem dinamicamente na tela

6. Ao clicar em Enviar, o sistema:

7. Valida todos os campos

8. Verifica se o CEP já existe no db.json

9. Salva o novo registro com data e hora

10. O usuário recebe feedback de sucesso ou erro



Observações finais

Esse projeto demonstra:

⦁	Boas práticas com Angular (Reactive Forms, Services, Subscriptions)

⦁	Integração com API externa

⦁	Consumo de API local com persistência

⦁	Tratamento de erros e validações

⦁	Organização limpa e separação por módulos/serviços


Versionamento GIT

1.	git init

2.	git add .

3.	git commit -m "Atualização Final"

