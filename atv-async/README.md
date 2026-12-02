# 📝 Criador de Perfis Interativo - Node.js

Um aplicativo de linha de comando (CLI) para criar e salvar perfis de usuário, feito com Node.js e TypeScript.
Desenvolvido para praticar conceitos de Programação Orientada a Objetos, manipulação de arquivos e assincronismo.

## 🚀 Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

  - [Node.js](https://nodejs.org/en)
  - [TypeScript](https://www.typescriptlang.org/)
  - [Inquirer.js](https://github.com/SBoudrias/Inquirer.js/)

## 📂 Estrutura do Projeto

```
/AsyncAtv
│
├── src
│   ├── database
│   │   └── 📄 database.json   # Arquivo de "banco de dados"
│   │
│   ├── models
│   │   └── 📜 Perfil.ts       # Classe que representa o modelo de dados
│   │
│   ├── repositories
│   │   └── 📜 PerfilRepository.ts # Classe que gerencia a leitura/escrita
│   │
│   ├── 📜 index.ts           # Ponto de entrada da aplicação
│   └── 📜 InteractiveCli.ts  # Classe que gerencia a interface com o usuário
│
├── 📦 package.json
├── 📄 tsconfig.json
└── 📄 README.md             # Este arquivo
```

## 📥 Instalação

```sh
# Clone este repositório (substitua pela URL do seu repositório)
$ git clone https://github.com/ferreiraryan/AsyncAtv

# Acesse o diretório do projeto
$ cd AsyncAtv

# Instale as dependências
$ npm install

# Execute o projeto
$ npm run start
```

## 🛠️ Uso

O aplicativo é interativo e funciona totalmente pelo terminal. Ao executar `npm run start`, um menu com perguntas será exibido. Basta responder às perguntas para criar e salvar um novo perfil.

Os perfis criados são salvos em formato JSON no arquivo `src/database/database.json`.

## 🤝 Contribuindo

Sinta-se à vontade para contribuir\! Basta seguir estes passos:

1.  Faça um **fork** do projeto.
2.  Crie uma **branch** com a sua funcionalidade (`git checkout -b minha-funcionalidade`).
3.  Faça o commit das suas alterações (`git commit -m 'Adicionando nova funcionalidade'`).
4.  Faça o push para a sua branch (`git push origin minha-funcionalidade`).
5.  Abra um **Pull Request**.

## 📬 Contato

  - **Ryan** - [ryanferreira4883@gmail.com](mailto:ryanferreira4883@gmail.com)
  - **GitHub** - [https://github.com/ferreiraryan](https://github.com/ferreiraryan)
  - **LinkedIn** - [https://www.linkedin.com/in/ferryan/](https://www.linkedin.com/in/ferryan/)
