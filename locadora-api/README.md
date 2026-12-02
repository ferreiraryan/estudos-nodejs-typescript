# 🚀 Locadora API

Uma APi de locacao de filmes. Ela permite salvar, alugar, devolver e editar os filmes.

---

## ⚙️ Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

- [Node.js](https://nodejs.org/en/) e [TypeScript](https://www.typescriptlang.org/)
- [UUID](https://www.npmjs.com/package/uuid) para geração de identificadores únicos

---

## 📂 Estrutura do Projeto


```

/locadora_TS
├── database /
│   └── filmes.json # Arquivo de persistência dos dados
├── src /
│   └── server.ts # Codigo da API
├── README.md # Este arquivo
├── package.json # Dependencias e sripts
└── tsconfig.json #Configurações do TypeScript

```

---

## 📥 Instalação e Configuração

```bash
# Clone este repositório
git clone https://github.com/ferreiraryan/locadora_TS-_API/

# Acesse o diretório
cd locadora_TS-_API

# Instale as dependências
npm install

# Após a instalação, execute o projeto
npm start
```

---

## 📖 Endpoints da API

A URL base para todos os endpoints é `http://localhost:3001`.

### Filmes

#### `GET /filmes`
Retorna uma lista de todos os filmes.
-   **Query Params (Opcional):**
    -   `search`: Filtra os filmes cujo título ou diretor contenham o termo da busca.
-   **Exemplo de uso:** `GET /filmes?search=Tarantino`
-   **Resposta de Sucesso (200 OK):**
    ```json
    [
      {
        "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
        "titulo": "Pulp Fiction",
        "diretor": "Quentin Tarantino",
        "ano": 1994,
        "disponivel": true
      }
    ]
    ```

---

#### `POST /filmes`
Adiciona um novo filme ao catálogo.
-   **Corpo da Requisição (Body):**
    ```json
    {
      "titulo": "Interestelar",
      "diretor": "Christopher Nolan",
      "ano": 2014
    }
    ```
-   **Resposta de Sucesso (200 OK):**
    ```json
    {
      "message": "Filme adicionado com sucesso!"
    }
    ```
-   **Resposta de Erro (422 Unprocessable Entity):**
    ```json
    {
      "message": "O campo não pode ser nulo"
    }
    ```

---

#### `PUT /filmes/:id`
Atualiza o título de um filme específico pelo seu `id`.
-   **Corpo da Requisição (Body):**
    ```json
    {
      "titulo": "Pulp Fiction: Tempo de Violência"
    }
    ```
-   **Resposta de Sucesso (200 OK):**
    ```json
    {
      "message": "Filme com ID {id} atualizado com sucesso."
    }
    ```
-   **Resposta de Erro (404 Not Found):**
    ```json
    {
      "message": "Filme não encontrado"
    }
    ```

---

#### `DELETE /filmes/:id`
Deleta um filme específico pelo seu `id`.
-   **Resposta de Sucesso (200 OK):**
    ```json
    {
      "message": "Filme com ID {id} deletado com sucesso."
    }
    ```
-   **Resposta de Erro (404 Not Found):**
    ```json
    {
      "message": "Filme não encontrado"
    }
    ```

---

#### `PUT /filmes/alugar/:id`
Altera o status de um filme para `disponivel: false`.
-   **Resposta de Sucesso (200 OK):**
    ```json
    {
      "message": "Filme alugado."
    }
    ```

---

#### `PUT /filmes/devolver/:id`
Altera o status de um filme para `disponivel: true`.
-   **Resposta de Sucesso (200 OK):**
    ```json
    {
      "message": "Filme devolvido."
    }
    ```

---

## 🤝 Contribuindo

Sinta-se à vontade para contribuir! Basta seguir os passos abaixo:

1. Faça um **fork** do projeto.
2. Crie uma **branch** com a sua feature: `git checkout -b minha-feature`
3. Faça **commit** das suas alterações: `git commit -m 'Adiciona nova feature'`
4. Envie para o GitHub: `git push origin minha-feature`
5. Abra um **Pull Request**

---

## 📬 Contato

- **Ryan Ferreira** - [ryanferreira4883@gmail.com](mailto:ryanferreira4883@gmail.com)
- **GitHub** - [https://github.com/ferreiraryan](https://github.com/ferreiraryan)
- **LinkedIn** - [https://www.linkedin.com/in/ferryan/](https://www.linkedin.com/in/ferryan/)

---
