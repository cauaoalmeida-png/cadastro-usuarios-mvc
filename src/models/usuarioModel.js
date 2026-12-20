// src/models/usuarioModel.js
const prisma = require('../config/prisma');

const criar = async (dados) => {
  return await prisma.usuario.create({
    data: dados
  });
};

module.exports = { criar };
