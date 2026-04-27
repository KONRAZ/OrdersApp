import api from './api';

// Моковые данные для разработки, пока API не готов
const mockOrders = [
  {
    id: 1,
    orderNumber: 'ORD-001',
    senderCity: 'Москва',
    senderAddress: 'ул. Тверская, 10',
    recipientCity: 'Санкт-Петербург',
    recipientAddress: 'ул. Невский, 25',
    cargoWeight: 5.5,
    pickupDate: '2024-01-15',
    createdAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 2,
    orderNumber: 'ORD-002',
    senderCity: 'Казань',
    senderAddress: 'ул. Баумана, 5',
    recipientCity: 'Нижний Новгород',
    recipientAddress: 'ул. Большая Покровская, 15',
    cargoWeight: 12.0,
    pickupDate: '2024-01-16',
    createdAt: '2024-01-11T14:30:00Z'
  }
];

class OrderService {
  // Получение всех заказов
  async getOrders() {
    try {
      // Временно используем моковые данные
      // const response = await api.get('/orders');
      // return response.data;
      
      // Имитация задержки API
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockOrders;
    } catch (error) {
      throw new Error('Ошибка при загрузке заказов');
    }
  }

  // Создание нового заказа
  async createOrder(orderData) {
    try {
      // Временно используем моковые данные
      // const response = await api.post('/orders', orderData);
      // return response.data;
      
      // Имитация создания заказа
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Имитация ошибки валидации (10% шанс)
      if (Math.random() < 0.1) {
        const error = new Error('Ошибка валидации');
        error.response = {
          status: 400,
          data: {
            errors: {
              senderCity: 'Это поле обязательно для заполнения'
            }
          }
        };
        throw error;
      }
      
      const newOrder = {
        id: mockOrders.length + 1,
        orderNumber: `ORD-${String(mockOrders.length + 1).padStart(3, '0')}`,
        ...orderData,
        createdAt: new Date().toISOString()
      };
      
      mockOrders.unshift(newOrder);
      return newOrder;
    } catch (error) {
      throw error;
    }
  }

  // Получение заказа по ID
  async getOrderById(id) {
    try {
      // const response = await api.get(`/orders/${id}`);
      // return response.data;
      
      await new Promise(resolve => setTimeout(resolve, 300));
      const order = mockOrders.find(o => o.id === parseInt(id));
      if (!order) {
        throw new Error('Заказ не найден');
      }
      return order;
    } catch (error) {
      throw error;
    }
  }
}

export default new OrderService();
