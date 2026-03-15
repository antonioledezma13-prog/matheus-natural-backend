const express = require('express');
const router  = express.Router();
const axios   = require('axios');

// POST /api/contacto
router.post('/', async (req, res) => {
  const { nombre, contacto, tipoPiel, producto, mensaje } = req.body;

  if (!nombre || !contacto) {
    return res.status(400).json({ ok: false, error: 'Nombre y contacto son obligatorios.' });
  }

  const texto =
    `🌿 *Nueva consulta - Matheus Natural*\n` +
    `👤 Nombre: ${nombre}\n` +
    `📱 Contacto: ${contacto}\n` +
    `🧴 Tipo de piel: ${tipoPiel || 'No especificado'}\n` +
    `🛍️ Producto: ${producto || 'No especificado'}\n` +
    `💬 Mensaje: ${mensaje || 'Sin mensaje adicional.'}`;

  try {
    const phone  = process.env.CALLMEBOT_PHONE;
    const apikey = process.env.CALLMEBOT_APIKEY;

    await axios.get('https://api.callmebot.com/whatsapp.php', {
      params: {
        phone,
        text: texto,
        apikey
      }
    });

    res.json({ ok: true, message: 'Consulta enviada correctamente.' });
  } catch (err) {
    console.error('CallMeBot error:', err.message);
    res.status(500).json({ ok: false, error: 'Error al enviar la notificación. Intenta de nuevo.' });
  }
});

module.exports = router;
