# Raízes do Nordeste — API Back-end

API REST desenvolvida com NestJS para o sistema de pedidos da rede de lanchonetes Raízes do Nordeste.

## Requisitos

- Node.js v18+
- PostgreSQL v14+
- npm

## Configuração

Clone o repositório e instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` na raiz do projeto com base no `.env.example`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=admin
DB_NAME=raizes_do_nordeste
JWT_SECRET=sua_chave_secreta
```

Crie o banco de dados no PostgreSQL:

```bash
psql -U postgres -c "CREATE DATABASE raizes_do_nordeste;"
```

## Como rodar

```bash
npm run start:dev
```

A API sobe em `http://localhost:3000`.

## Documentação

Acesse o Swagger em `http://localhost:3000/api`.

## Coleção Postman

O arquivo `postman_collection.json` está na raiz do repositório com os cenários de teste organizados.

## Tecnologias

- NestJS
- TypeORM
- PostgreSQL
- JWT
- Swagger/OpenAPI
- Bcrypt