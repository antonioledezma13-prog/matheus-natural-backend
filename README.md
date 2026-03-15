# 🌿 Matheus Natural – Backend

Express API con CallMeBot, catálogo de productos y sistema de pedidos.

## Endpoints
- `GET  /health`           → Estado del servidor
- `GET  /api/productos`    → Lista de productos
- `POST /api/contacto`     → Envía consulta por WhatsApp
- `POST /api/pedidos`      → Envía pedido por WhatsApp

## Variables de entorno requeridas
```
CALLMEBOT_PHONE=584144430442
CALLMEBOT_APIKEY=tu_apikey
```

## Correr localmente
```bash
npm install
cp .env.example .env   # completar con tu apikey
npm run dev
```
