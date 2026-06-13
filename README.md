# API UniFECAF Flix

API REST para gerenciamento do acervo de filmes da plataforma de streaming **UniFECAF Flix**, desenvolvida em **Node.js** com **Express** e banco de dados **MySQL**, seguindo a arquitetura **MVC** e o padrão **REST**.

---

## Tecnologias utilizadas

- **Node.js** – ambiente de execução JavaScript no servidor
- **Express** – framework para criação de rotas e servidor HTTP
- **MySQL** (via driver `mysql2`) – banco de dados relacional
- **dotenv** – leitura de variáveis de ambiente
- **cors** – liberação de acesso para clientes externos (Postman, front-end)

---

## Estrutura de pastas (MVC)

```
unifecaf-flix-api/
├── database/
│   └── script.sql              # Script de criação do banco + carga de dados
├── src/
│   ├── config/
│   │   └── database.js         # Conexão (pool) com o MySQL
│   ├── models/
│   │   └── filmeModel.js       # MODEL  -> acesso ao banco de dados
│   ├── controllers/
│   │   └── filmeController.js  # CONTROLLER -> regra de negócio + status HTTP
│   ├── routes/
│   │   └── filmeRoutes.js      # Definição dos endpoints
│   ├── middlewares/
│   │   └── errorHandler.js     # Tratamento de erros e rota inexistente
│   └── app.js                  # Configuração do Express
├── server.js                   # Ponto de entrada (sobe o servidor)
├── .env                        # Variáveis de ambiente (edite suas credenciais)
├── .env.example                # Modelo de variáveis de ambiente
├── package.json
└── README.md
```

---

## Como executar o projeto (passo a passo)

### 1. Pré-requisitos
- Ter o **Node.js** instalado (versão 18 ou superior) → https://nodejs.org
- Ter o **MySQL** instalado e rodando (MySQL Server / Workmench ou XAMPP)

### 2. Criar o banco de dados
Abra o **MySQL Workbench** (ou o terminal do MySQL) e execute o arquivo:

```
database/script.sql
```

Isso cria o banco `db_controle_filmes`, a tabela `tbl_filme` e insere 12 filmes.

> Pelo terminal você também pode rodar:
> ```bash
> mysql -u root -p < database/script.sql
> ```

### 3. Configurar as credenciais
Abra o arquivo **`.env`** e ajuste o usuário e a senha do seu MySQL:

```env
PORT=8080
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=db_controle_filmes
```

### 4. Instalar as dependências
No terminal do VSCode, dentro da pasta do projeto:

```bash
npm install
```

### 5. Iniciar a API
```bash
npm start
```

Se tudo estiver certo, aparecerá:

```
API UniFECAF Flix iniciada!
Servidor rodando em: http://localhost:8080
Conexao com o banco de dados MySQL estabelecida com sucesso!
```

---

## Endpoints da API

Prefixo base: **`/v1/controle-filmes`**

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/v1/controle-filmes/filme` | Lista todos os filmes |
| GET | `/v1/controle-filmes/filme/:id` | Busca um filme pelo ID |
| GET | `/v1/controle-filmes/filtro/filme?nome=xxx` | Filtra filmes por nome (ou parte) ou sinopse |

### Exemplos de uso (Postman ou navegador)

```
GET  http://localhost:8080/v1/controle-filmes/filme
GET  http://localhost:8080/v1/controle-filmes/filme/3
GET  http://localhost:8080/v1/controle-filmes/filtro/filme?nome=matrix
```

---

## Status HTTP utilizados

| Código | Quando ocorre |
|--------|---------------|
| `200 OK` | Requisição bem-sucedida com dados retornados |
| `400 Bad Request` | Parâmetro inválido (ID não numérico, filtro sem termo) |
| `404 Not Found` | Filme/recurso não encontrado ou rota inexistente |
| `500 Internal Server Error` | Erro interno (ex.: falha de conexão com o banco) |

---

##  Autoria
Trabalho acadêmico – disciplina *Web Programming for Back-End* – UniFECAF.
