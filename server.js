require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const productosRouter = require('./routes/productos');
const contactoRouter  = require('./routes/contacto');
const pedidosRouter   = require('./routes/pedidos');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ──────────────────────────────────────────────
app.use(cors({
  origin: [
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    /\.vercel\.app$/        // cualquier deploy de Vercel
  ],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// ── Rutas ────────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'matheus-natural-backend' }));

app.use('/api/productos', productosRouter);
app.use('/api/contacto',  contactoRouter);
app.use('/api/pedidos',   pedidosRouter);

// 404 catch-all
app.use((req, res) => res.status(404).json({ ok: false, error: 'Ruta no encontrada' }));

// ── Arranque ─────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🌿 Matheus Natural backend corriendo en puerto ${PORT}`);
});
