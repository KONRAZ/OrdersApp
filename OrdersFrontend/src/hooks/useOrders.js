import { useState, useEffect } from 'react';
import orderService from '../services/orderService';

export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // Загрузка заказов
  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await orderService.getOrders();
      // Сортировка по дате создания (новые сверху)
      const sortedOrders = data.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );
      setOrders(sortedOrders);
    } catch (err) {
      setError(err.message);
      console.error('Error loading orders:', err);
    } finally {
      setLoading(false);
    }
  };

  // Создание заказа
  const createOrder = async (orderData) => {
    try {
      setLoading(true);
      const newOrder = await orderService.createOrder(orderData);
      // Добавляем новый заказ в начало списка
      setOrders(prev => [newOrder, ...prev]);
      return newOrder;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Получение заказа по ID
  const getOrderById = async (id) => {
    try {
      setLoading(true);
      const order = await orderService.getOrderById(id);
      return order;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Выбор заказа
  const selectOrder = (orderId) => {
    setSelectedOrderId(orderId);
  };

  // Очистка выбора
  const clearSelection = () => {
    setSelectedOrderId(null);
  };

  // Получение выбранного заказа
  const selectedOrder = orders.find(order => order.id === selectedOrderId);

  // Инициализация при монтировании
  useEffect(() => {
    loadOrders();
  }, []);

  return {
    orders,
    loading,
    error,
    selectedOrderId,
    selectedOrder,
    loadOrders,
    createOrder,
    getOrderById,
    selectOrder,
    clearSelection
  };
};
