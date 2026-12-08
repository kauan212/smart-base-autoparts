const express = require('express');

const router = express.Router();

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

// ROTAS DE ARTIGOS
router.get('/opcoes', listarOpcoesArtigo);
router.get('/', listarArtigos);
router.get('/:id', buscarArtigo);
router.post('/', criarArtigo);
router.put('/:id', editarArtigo);
router.delete('/:id', excluirArtigo);

module.exports = router;