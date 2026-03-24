# 🔒 Sistema de Cadastro com Hashing (Bcrypt)

Esse projeto é um sistema de back-end simples desenvolvido para fins de estudo, focado na implementação de segurança para armazenamento de senhas de usuários utilizando a biblioteca `bcryptjs` e o banco de dados MySQL.

## 🚀 Tecnologias Utilizadas

* **Node.js**: Ambiente de execução JavaScript.
* **Express**: Framework para criação de rotas e APIs.
* **MySQL**: Banco de dados relacional para persistência de dados.
* **Bcryptjs**: Biblioteca para hashing e salting de senhas.
* **Cors**: Para permitir o acesso de diferentes origens.

## 📋 Funcionalidades

* [x] Cadastro de usuários com login e senha.
* [x] Hashing automático de senhas antes da inserção no banco de dados.
* [x] Conexão segura com banco de dados MySQL.

## 📂 Estrutura do Projeto

* `server.js`: Arquivo principal que contém as rotas e a lógica do servidor Express.
* `db.js`: Configuração da conexão com o banco de dados MySQL.
* `script-mysql.txt`: Contém os comandos SQL para criar a base de dados e as tabelas necessárias.
* `package.json`: Lista de dependências e scripts do projeto.

## 🛠️ Como Instalar e Rodar

### 1. Clonar o repositório ou baixar os arquivos
```bash
# Se você usar git
git clone https://github.com/lucasbernardes26/atividade-bcrypt
```

### 2. Instalar as Dependências
Navega até à pasta do projeto e instala todas as bibliotecas listadas no `package.json` (Express, Bcryptjs, MySQL2, etc.):
```bash
npm install express mysql2 cors bcryptjs
```

### 3. Configurar o Banco de Dados (MySQL)
Para que o sistema consiga guardar os utilizadores, você precisa preparar o seu banco de dados:

Executar o Script: Abra o seu cliente MySQL (ex: Workbench) e execute os comandos que estão no ficheiro script-mysql.txt que pode ser encontrado na raiz do projeto.

Ajustar a Conexão: Abre o ficheiro db.js e verifica se as credenciais (user, password e host) correspondem às do teu ambiente local:

```bash
// Exemplo dentro do db.js
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'teu_usuario',      // Altera aqui
  password: 'tua_password', // Altera aqui
  database: 'nome_do_banco' // Altera aqui
});
```

#
Desenvolvido por Lucas Bernardes durante os estudos de Back-end com Node.js.