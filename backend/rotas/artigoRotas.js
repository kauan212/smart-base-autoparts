const express = require('express');

const router = express.Router();

const autenticacao = require('../middlewares/autenticacao');

const {
    listarArtigos,
    listarTodosArtigosAdmin,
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

// ROTAS EXCLUSIVAS PARA ADMINISTRADORES
router.get(
    '/admin/todos',
    autenticacao.verificarAutenticacao,
    autenticacao.verificarAdministrador,
    listarTodosArtigosAdmin
);

// ROTAS PÚBLICAS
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