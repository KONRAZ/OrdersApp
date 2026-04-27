import React, { useMemo, useCallback } from 'react';
import styles from './OrderList.module.css';

const VirtualOrderList = ({ 
  orders, 
  onOrderSelect, 
  selectedOrderId,
  itemHeight = 70, // Высота одного элемента
  containerHeight = 600 // Высота контейнера
}) => {
  const [scrollTop, setScrollTop] = React.useState(0);
  
  // Вычисляем видимые элементы
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      orders.length
    );
    
    return orders.slice(startIndex, endIndex).map((order, index) => ({
      ...order,
      index: startIndex + index
    }));
  }, [orders, scrollTop, itemHeight, containerHeight]);

  // Обработчик скролла
  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop);
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  return (
    <div 
      className={styles.virtualListContainer}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div 
        className={styles.virtualListSpacer}
        style={{ height: orders.length * itemHeight }}
      >
        {visibleItems.map((order) => (
          <div
            key={order.id}
            className={`${styles.orderItem} ${
              selectedOrderId === order.id ? styles.selected : ''
            }`}
            style={{
              position: 'absolute',
              top: order.index * itemHeight,
              left: 0,
              right: 0,
              height: itemHeight
            }}
            onClick={() => onOrderSelect(order.id)}
          >
            <div className={styles.orderNumber}>
              {order.orderNumber}
            </div>
            <div className={styles.orderDate}>
              {formatDate(order.createdAt)}
            </div>
            <div className={styles.pickupDate}>
              {formatDate(order.pickupDate)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VirtualOrderList;
