```

\# Troubleshooting



\## Mensajes no llegan

\- Verificar Twilio webhook configurado

\- Revisar logs del backend



\## Voz no transcribe

\- Verificar OPENAI\_API\_KEY en .env

\- Confirmar creditos en cuenta OpenAI



\## Dashboard no carga

\- Verificar VITE\_API\_URL en frontend/.env

\- Limpiar cache: rm -rf node\_modules \&\& npm install



Contacto: soporte@deliverpro.com

Guarda y cierra. Luego:

bash# Crear api-docs.md

notepad docs/api-docs.md

```



Copia esto:

```

\# API Documentation



\## Endpoints Principales



GET /api/orders - Listar ordenes

POST /api/orders - Crear orden

PATCH /api/orders/:id - Actualizar estado



GET /api/menu - Listar menu

POST /api/menu - Agregar item



POST /webhook/whatsapp - Recibir mensajes Twilio



Ver README para ejemplos completos.

