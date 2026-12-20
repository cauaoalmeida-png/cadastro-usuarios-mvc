// src/controllers/usuarioController.js

const bcrypt = require('bcryptjs');
const usuarioModel = require('../models/usuarioModel');

const cadastrar = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    // 1. Defina o fator de custo (padrão: 10)
    const saltRounds = 10;

    // 2. Criptografe a senha com bcryptjs
    const senhaHash = await bcrypt.hash(senha, saltRounds);

    // 3. Envie para o Model com a senha já criptografada
    const usuario = await usuarioModel.criar({
      nome,
      email,
      senha: senhaHash
    });

    // 4. Responda com status 201 Created sem exibir a senha
    return res.status(201).json({
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email
    });
  } catch (error) {
    // Trata o erro de e-mail duplicado (restrição @unique do Prisma)
    if (error.code === 'P2002') {
      return res.status(409).json({
        erro: 'Este e-mail já está cadastrado.'
      });
    }

    console.error(error);
    return res.status(500).json({
      erro: 'Erro interno ao cadastrar usuário.'
    });
  }
};

module.exports = { cadastrar };
