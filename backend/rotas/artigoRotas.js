const express = require('express');

const router = express.Router();

const autenticacao = require('../middlewares/autenticacao');

const {
    listarArtigos,
    buscarArtigo,
    criarArtigo,
    editarArtigo,
    excluirArtigo
} = require('../controladores/artigoController');

const {
    listarOpcoesArtigo
} = require('../controladores/artigoOpcoesController');

// ROTAS PÚBLICAS
router.get('/opcoes', listarOpcoesArtigo);
router.get('/', listarArtigos);
router.get('/:id', buscarArtigo);

// ROTAS EXCLUSIVAS PARA ADMINISTRADORES
router.post(
    '/',
    autenticacao.verificarAutenticacao,
    autenticacao.verificarAdministrador,
    criarArtigo
);

router.put(
    '/:id',
    autenticacao.verificarAutenticacao,
    autenticacao.verificarAdministrador,
    editarArtigo
);

router.delete(
    '/:id',
    autenticacao.verificarAutenticacao,
    autenticacao.verificarAdministrador,
    excluirArtigo
);

module.exports = router;