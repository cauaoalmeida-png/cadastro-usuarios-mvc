// src/app.js
require('dotenv').config();

const express = require('express');
const usuarioRoutes = require('./routes/usuarioRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // OBRIGATÓRIO: para ler o req.body em formato JSON
app.use(usuarioRoutes);

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}!`));
