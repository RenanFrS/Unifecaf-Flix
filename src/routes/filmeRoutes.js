const express = require('express');
const router = express.Router();
const filmeController = require('../controllers/filmeController');

// Rota para filtrar filmes
router.get('/filtro/filme', filmeController.filtrar);

// Lista todos
router.get('/filme', filmeController.listarTodos);

// Busca por ID
router.get('/filme/:id', filmeController.buscarPorId);

module.exports = router;
