// Order Controller
// TODO: Implementar lógica de órdenes

export const getAllOrders = async (req, res) => {
  // TODO: Obtener órdenes de la base de datos
  res.json({ message: 'Get all orders' });
};

export const createOrder = async (req, res) => {
  // TODO: Crear nueva orden
  res.json({ message: 'Create order' });
};

export const updateOrderStatus = async (req, res) => {
  // TODO: Actualizar estado de orden
  res.json({ message: 'Update order status' });
};
