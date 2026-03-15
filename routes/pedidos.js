const express = require('express');
const router  = express.Router();
const axios   = require('axios');

// POST /api/pedidos
router.post('/', async (req, res) => {
  const { nombre, contacto, direccion, items, notas } = req.body;

  if (!nombre || !contacto || !items || items.length === 0) {
    return res.status(400).json({ ok: false, error: 'Nombre, contacto e items son obligatorios.' });
  }

  const listaItems = items
    .map(item => `  • ${item.nombre}${item.cantidad ? ` x${item.cantidad}` : ''}`)
    .join('\n');

  const texto =
    `🛒 *Nuevo Pedido - Matheus Natural*\n` +
    `👤 Nombre: ${nombre}\n` +
    `📱 Contacto: ${contacto}\n` +
    `📍 Dirección/Zona: ${direccion || 'No especificada'}\n` +
    `🧴 Productos:\n${listaItems}\n` +
    `📝 Notas: ${notas || 'Ninguna'}`;

  try {
    const phone  = process.env.CALLMEBOT_PHONE;
    const apikey = process.env.CALLMEBOT_APIKEY;

    await axios.get('https://api.callmebot.com/whatsapp.php', {
      params: { phone, text: texto, apikey }
    });

    res.json({ ok: true, message: 'Pedido recibido. Te contactaremos pronto.' });
  } catch (err) {
    console.error('CallMeBot error:', err.message);
    res.status(500).json({ ok: false, error: 'Error al procesar el pedido. Intenta de nuevo.' });
  }
});

module.exports = router;
