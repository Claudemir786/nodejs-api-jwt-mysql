#  API REST com Node.js, JWT e MySQL

Este repositório contém uma **API REST desenvolvida para fins de estudo**, utilizando **Node.js**, **Express**, **JWT para autenticação** e **MySQL** como banco de dados.
O projeto foi organizado seguindo uma **estrutura em camadas**, facilitando a manutenção, leitura e escalabilidade do código.

---

##  Tecnologias Utilizadas

* **Node.js**
* **Express**
* **MySQL**
* **JWT (JSON Web Token)**
* **JavaScript**
* **Nodemon** (desenvolvimento)

---

##  Estrutura de Pastas

A API foi organizada de forma modular, separando responsabilidades:

```
src/
│
├── controller/
│   ├── productController.js
│   └── userController.js
│
├── DAO/
│   ├── database.js
│   ├── productDao.js
│   ├── userDao.js
│   └── tablesDatabase.sql
│
├── middleware/
│   └── auth.js
│
├── routes/
│   └── routes.js
│
├── utils/
│   └── tokenJwt.js
│
├── server.js
```


##  Organização das Camadas

### 🔹 Controller

Responsável por:

* Receber as requisições HTTP
* Validar dados
* Chamar os métodos da camada DAO
* Retornar respostas ao cliente

### 🔹 DAO (Data Access Object)

Responsável por:

* Conexão com o banco de dados MySQL
* Execução de queries SQL
* Isolamento da lógica de acesso aos dados

Inclui também o arquivo:

* `tablesDatabase.sql` → script para criação das tabelas no banco

### 🔹 Middleware

* `auth.js` → responsável por validar o **token JWT** nas rotas protegidas

### 🔹 Routes

* Centraliza todas as rotas da aplicação
* Aplica middlewares quando necessário

### 🔹 Utils

* `tokenJwt.js` → responsável por gerar e validar tokens JWT

---

##  Autenticação com JWT

A API utiliza **JWT** para proteger rotas sensíveis.

Fluxo básico:

1. Usuário realiza login
2. A API gera um **token JWT**
3. O token deve ser enviado no **header Authorization**
4. O middleware valida o token antes de permitir o acesso

Exemplo de header:

```
Authorization: Bearer SEU_TOKEN_AQUI
```

---

##  Banco de Dados

* Banco de dados: **MySQL**
* Conexão centralizada no arquivo:

  * `DAO/database.js`
* Queries organizadas por entidade (usuário, produto, etc.)

---


##  Objetivo do Projeto

Este projeto foi desenvolvido com foco em:

* Aprendizado de **APIs REST**
* Organização de código em camadas
* Implementação de **autenticação JWT**
* Integração com **MySQL**
* Boas práticas no backend com Node.js

---

## 👨‍💻 Autor

Projeto desenvolvido para **estudo e prática em backend**, com foco em organização, segurança e clareza de código.

