# 📍 Buscador de Endereços

Um projeto de aplicação web para buscar endereços a partir de dados JSON, com frontend e backend separados:

- **Frontend** hospedado no Vercel  
- **Backend** (JSON Server) hospedado no Render  

---

## 🔗 Links de Deploy

- Frontend (Vercel): [buscador-enderecos.vercel.app](https://buscador-enderecos.vercel.app/)  
- Backend (Render): [buscador-enderecos.onrender.com/enderecos](https://buscador-enderecos.onrender.com/enderecos)

---

## 💡 Sobre o Projeto

O projeto “Buscador de Endereços” é uma aplicação web que permite ao usuário inserir dados de endereços e visualizar informações em uma interface limpa. A API fake é servida por um JSON Server, ideal para protótipos ou como backend leve para frontends de demonstração.

Objetivos do projeto:
- Criar uma API simulada para dados de endereço (com JSON Server)  
- Construir um frontend para consumir essa API  
- Exibir boa arquitetura de pastas, comunicação frontend ↔ backend, e deploy em ambientes reais  

---

## 🧰 Tecnologias Utilizadas

| Parte | Tecnologias |
|---|---|
| **Frontend** | Angular / React / JavaScript (dependendo do seu stack) — ajuste conforme seu projeto |
| **Backend** | JSON Server (Node.js) |
| **Deploy** | Vercel (Frontend) e Render (Backend) |

---

## 🚀 Como Rodar Localmente

Siga os passos abaixo para rodar o projeto em sua máquina localmente:

### Pré-requisitos

- Node.js instalado  
- npm (ou yarn)  

### Passos

Estrutura do Projeto:

buscador-enderecos/
│
├── backend/                # API JSON Server
│   ├── db.json             # dados da API (endereços)
│   ├── package.json        # dependências do backend
│   └── …                   
│
└── frontend/               # Código do frontend
    ├── src/                # components, páginas, serviços
    ├── public/             # arquivos estáticos
    ├── package.json        # dependências do frontend
    └── …                   

💬 Como Usar

Ao abrir a aplicação frontend, você verá um formulário ou interface para inserção de dados ou busca de endereços.

Dependendo da implementação do frontend, você pode:

Adicionar novos endereços (via formulário)

Listar endereços cadastrados

Editar ou deletar (se for parte do seu projeto)

Esses dados são persistidos (em tempo de execução) no JSON Server. Se você reiniciar o servidor JSON, os dados voltam ao estado inicial definido no db.json.

✅ Deploy

O backend está em execução no Render.

O frontend está publicado no Vercel.

Isso simula um ambiente de produção leve para demonstração e portfólio.

🔧 Possíveis Melhorias Futuras

Persistência real, usando um banco de dados (PostgreSQL, MongoDB etc.)

Autenticação de usuário

Validação de formulários para inputs de endereço

Testes automatizados (unitários / de integração)

Deploy com CI/CD (GitHub Actions)

Interface mais avançada (mapas, geolocalização, autocomplete de endereço)

👨‍💻 Sobre o Autor

Nome: Leonardo Silva

GitHub: https://github.com/lvsilvaa
Portifolio: https://lvsilvaa.github.io/Portfolio-LeonardoSilva/
linkedin: https://www.linkedin.com/in/leonardosilva-826083231/