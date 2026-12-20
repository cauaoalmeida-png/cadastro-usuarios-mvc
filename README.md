# Cadastro de Usuários — API em MVC

API de cadastro de usuários feita no curso técnico do SENAI para praticar a arquitetura MVC (Model, View, Controller) com Node.js.

## Funcionalidades
- Cadastro de usuário com senha criptografada (bcryptjs)
- Listagem de usuários
- Persistência em banco de dados com Prisma ORM

## Tecnologias
Node.js, Express, Prisma, MySQL e bcryptjs.

## Estrutura
```
src/
  app.js          inicia o servidor
  config/         conexão com o banco
  controllers/    regras de negócio
  models/         acesso aos dados
  routes/         rotas da API
prisma/           modelo do banco e migrations
```

## Como rodar
1. Crie um `.env` com `DATABASE_URL="mysql://USUARIO:SENHA@localhost:3306/cadastro"`
2. `npm install`
3. `npx prisma migrate dev`
4. `npm run dev`
