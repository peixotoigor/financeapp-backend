const express = require('express');
const router = express.Router();
const overviewController = require('../controllers/overviewController');

// Rota GET: para LER
router.get('/', overviewController.getOverview);

// Rota POST: para SALVAR
router.post('/', overviewController.criarTransacao);

// NOVA ROTA DELETE: O ':id' avisa ao Express que o que vier depois da barra é uma variável
router.delete('/:id', overviewController.deletarTransacao);

// Rota PUT: para ATUALIZAR (precisa do ID na URL para saber quem atualizar)
router.put('/:id', overviewController.atualizarTransacao);
module.exports = router;