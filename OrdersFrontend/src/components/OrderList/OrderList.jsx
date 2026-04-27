import React from 'react';
import styles from './OrderList.module.css';
import VirtualOrderList from './VirtualOrderList';

const OrderList = ({ orders, onOrderSelect, selectedOrderId, loading }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  if (loading) {
    return (
      <div className={styles.orderList}>
        <div className={styles.header}>
          <h2 className={styles.title}>Список заказов</h2>
        </div>
        <div className={styles.listContainer}>
          <div className={styles.loadingState}>
            <div className={styles.spinner}></div>
            <p>Загрузка заказов...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.orderList}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          Список заказов 
          <span className={styles.count}>({orders.length})</span>
        </h2>
      </div>
      <div className={styles.listContainer}>
        {orders.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Заказы отсутствуют</p>
            <p className={styles.emptyHint}>Создайте первый заказ с помощью кнопки выше</p>
          </div>
        ) : (
          orders.length > 50 ? (
            <VirtualOrderList
              orders={orders}
              onOrderSelect={onOrderSelect}
              selectedOrderId={selectedOrderId}
            />
          ) : (
            <div className={styles.ordersList}>
              {orders.map((order) => (
                <div
                  key={order.id}
                  className={`${styles.orderItem} ${
                    selectedOrderId === order.id ? styles.selected : ''
                  }`}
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
          )
        )}
      </div>
    </div>
  );
};

export default OrderList;
