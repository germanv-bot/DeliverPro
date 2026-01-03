import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'DeliverPro Backend'
  });
});

// API Routes (placeholder)
app.get('/api/orders', (req, res) => {
  res.json({ message: 'Orders endpoint - Coming soon' });
});

app.get('/api/menu', (req, res) => {
  res.json({ message: 'Menu endpoint - Coming soon' });
});

// WhatsApp Webhook (placeholder)
app.post('/webhook/whatsapp', (req, res) => {
  console.log('WhatsApp webhook received:', req.body);
  res.sendStatus(200);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 DeliverPro Backend running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`📱 WhatsApp webhook: http://localhost:${PORT}/webhook/whatsapp`);
});
