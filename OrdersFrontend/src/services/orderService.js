import api from './api';
import { CreateOrderDto, OrderDto } from '../contracts/index.js';

class OrderService {
  // Получение всех заказов
  async getOrders() {
    try {
      // Пробуем сначала базовый эндпоинт
      const response = await api.get('/orders');
      return response.data.map(order => OrderDto.fromApiResponse(order));
    } catch (error) {
      if (error.response?.status === 404) {
        // Если базовый не работает, пробуем кастомный
        try {
          const response = await api.get('/orders/get_all-orders');
          return response.data.map(order => OrderDto.fromApiResponse(order));
        } catch (customError) {
          throw new Error('API эндпоинты не найдены');
        }
      }
      throw new Error('Ошибка при загрузке заказов: ' + (error.message || 'Неизвестная ошибка'));
    }
  }

  // Создание нового заказа
  async createOrder(formData) {
    try {
      // Создаем CreateOrderDto из данных формы
      const createOrderDto = new CreateOrderDto({
        senderCity: formData.senderCity?.trim() || '',
        senderAddress: formData.senderAddress?.trim() || '',
        recipientCity: formData.recipientCity?.trim() || '',
        recipientAddress: formData.recipientAddress?.trim() || '',
        weight: parseFloat(formData.weight) || 0,
        pickupDate: formData.pickupDate || ''
      });
      
      // Валидация на стороне клиента
      const validation = createOrderDto.validate();
      if (!validation.isValid) {
        const error = new Error('Ошибка валидации');
        error.response = {
          status: 400,
          data: { errors: validation.errors }
        };
        throw error;
      }

      // Отправляем на сервер с правильными полями
      const response = await api.post('/orders/create-order', createOrderDto.toJSON());
      return OrderDto.fromApiResponse(response.data);
    } catch (error) {
      // Пробрасываем ошибку для обработки в компоненте
      if (error.response) {
        // Серверная ошибка (4xx, 5xx)
        throw error;
      } else if (error.request) {
        // Ошибка сети
        const networkError = new Error('Ошибка сети. Проверьте подключение к интернету');
        networkError.response = {
          status: 0,
          data: { errors: { network: 'Ошибка сети' } }
        };
        throw networkError;
      } else {
        // Другая ошибка
        throw new Error('Ошибка при создании заказа: ' + (error.message || 'Неизвестная ошибка'));
      }
    }
  }

  // Получение заказа по ID
  async getOrderById(id) {
    try {
      const response = await api.get(`/orders/get_by-id?id=${id}`);
      return OrderDto.fromApiResponse(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('Заказ не найден');
      }
      throw new Error('Ошибка при загрузке заказа: ' + (error.message || 'Неизвестная ошибка'));
    }
  }

  // Метод для проверки доступности API
  async checkApiAvailability() {
    try {
      await api.get('/orders/get_all-orders');
      return true;
    } catch (error) {
      return false;
    }
  }
}

export default new OrderService();
