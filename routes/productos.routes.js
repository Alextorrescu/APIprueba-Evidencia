const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productos.controllers');
router.get('/', productosController.getProductos);
router.post('/', productosController.createProductos);
router.put('/:id', productosController.updateProductos);
router.delete('/:codigo', productosController.eliminarProductos);

module.exports = router;