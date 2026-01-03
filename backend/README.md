# DeliverPro Backend

## Setup
```bash
npm install
cp .env.example .env
# Editar .env con tus credenciales
npm run dev
```

## Endpoints

- GET /health - Health check
- GET /api/orders - Listar órdenes
- POST /api/orders - Crear orden
- POST /webhook/whatsapp - Webhook de WhatsApp

## Tecnologías

- Node.js + Express
- Twilio (WhatsApp)
- OpenAI Whisper (Voz a texto)
- PostgreSQL + Prisma
