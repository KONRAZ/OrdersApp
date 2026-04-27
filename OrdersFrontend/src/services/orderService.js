import api from './api';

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
  },
  {
    id: 3,
    orderNumber: 'ORD-003',
    senderCity: 'Екатеринбург',
    senderAddress: 'ул. Малышева, 30',
    recipientCity: 'Челябинск',
    recipientAddress: 'пр. Ленина, 45',
    cargoWeight: 8.2,
    pickupDate: '2024-01-17',
    createdAt: '2024-01-12T09:15:00Z'
  },
  {
    id: 4,
    orderNumber: 'ORD-004',
    senderCity: 'Новосибирск',
    senderAddress: 'ул. Красный проспект, 100',
    recipientCity: 'Омск',
    recipientAddress: 'ул. Ленина, 5',
    cargoWeight: 15.7,
    pickupDate: '2024-01-18',
    createdAt: '2024-01-13T16:45:00Z'
  },
  {
    id: 5,
    orderNumber: 'ORD-005',
    senderCity: 'Ростов-на-Дону',
    senderAddress: 'ул. Пушкинская, 20',
    recipientCity: 'Краснодар',
    recipientAddress: 'ул. Красная, 150',
    cargoWeight: 6.3,
    pickupDate: '2024-01-19',
    createdAt: '2024-01-14T11:20:00Z'
  },
  {
    id: 6,
    orderNumber: 'ORD-006',
    senderCity: 'Самара',
    senderAddress: 'ул. Молодогвардейская, 75',
    recipientCity: 'Уфа',
    recipientAddress: 'пр. Октября, 10',
    cargoWeight: 9.8,
    pickupDate: '2024-01-20',
    createdAt: '2024-01-15T13:00:00Z'
  },
  {
    id: 7,
    orderNumber: 'ORD-007',
    senderCity: 'Воронеж',
    senderAddress: 'ул. Плехановская, 35',
    recipientCity: 'Волгоград',
    recipientAddress: 'пр. Ленина, 25',
    cargoWeight: 11.4,
    pickupDate: '2024-01-21',
    createdAt: '2024-01-16T08:30:00Z'
  },
  {
    id: 8,
    orderNumber: 'ORD-008',
    senderCity: 'Пермь',
    senderAddress: 'ул. Ленина, 50',
    recipientCity: 'Ижевск',
    recipientAddress: 'ул. Удмуртская, 85',
    cargoWeight: 7.1,
    pickupDate: '2024-01-22',
    createdAt: '2024-01-17T15:10:00Z'
  },
  {
    id: 9,
    orderNumber: 'ORD-009',
    senderCity: 'Саратов',
    senderAddress: 'ул. Московская, 40',
    recipientCity: 'Тольятти',
    recipientAddress: 'пр. Ленина, 60',
    cargoWeight: 4.9,
    pickupDate: '2024-01-23',
    createdAt: '2024-01-18T10:45:00Z'
  },
  {
    id: 10,
    orderNumber: 'ORD-010',
    senderCity: 'Тюмень',
    senderAddress: 'ул. Республики, 15',
    recipientCity: 'Ханты-Мансийск',
    recipientAddress: 'ул. Мира, 30',
    cargoWeight: 13.6,
    pickupDate: '2024-01-24',
    createdAt: '2024-01-19T14:20:00Z'
  },
  {
    id: 11,
    orderNumber: 'ORD-011',
    senderCity: 'Иркутск',
    senderAddress: 'ул. Карла Маркса, 20',
    recipientCity: 'Улан-Удэ',
    recipientAddress: 'ул. Смолина, 10',
    cargoWeight: 8.8,
    pickupDate: '2024-01-25',
    createdAt: '2024-01-20T09:55:00Z'
  },
  {
    id: 12,
    orderNumber: 'ORD-012',
    senderCity: 'Хабаровск',
    senderAddress: 'ул. Муравьева-Амурского, 5',
    recipientCity: 'Владивосток',
    recipientAddress: 'ул. Светланская, 100',
    cargoWeight: 16.2,
    pickupDate: '2024-01-26',
    createdAt: '2024-01-21T12:30:00Z'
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
