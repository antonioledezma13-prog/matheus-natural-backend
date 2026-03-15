const express  = require('express');
const router   = express.Router();
const productos = require('../data/productos');

// GET /api/productos – todos los productos
router.get('/', (req, res) => {
  res.json({ ok: true, data: productos });
});

// GET /api/productos/:id – un producto específico
router.get('/:id', (req, res) => {
  const producto = productos.find(p => p.id === parseInt(req.params.id));
  if (!producto) return res.status(404).json({ ok: false, error: 'Producto no encontrado' });
  res.json({ ok: true, data: producto });
});

module.exports = router;
