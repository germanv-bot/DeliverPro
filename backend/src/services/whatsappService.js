// WhatsApp Service (Twilio)
// TODO: Implementar integración con Twilio

export const sendMessage = async (to, message) => {
  // TODO: Enviar mensaje por WhatsApp
  console.log(`Sending message to ${to}: ${message}`);
};

export const sendOrderConfirmation = async (order, deliveryTime) => {
  // TODO: Enviar confirmación de orden
  const message = `¡Orden recibida! Tu pedido estará llegando en ${deliveryTime} minutos. ¡Muchas gracias por tu preferencia! 🌮`;
  console.log(`Confirmation: ${message}`);
};
