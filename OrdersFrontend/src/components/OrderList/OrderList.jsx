import React from 'react';
import styles from './OrderList.module.css';

const OrderList = ({ orders, onOrderSelect, selectedOrderId }) => {
  return (
    <div className={styles.orderList}>
      <div className={styles.header}>
        <h2 className={styles.title}>Список заказов</h2>
      </div>
      <div className={styles.listContainer}>
        {orders.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Заказы отсутствуют</p>
          </div>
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
                  {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                </div>
                <div className={styles.pickupDate}>
                  {new Date(order.pickupDate).toLocaleDateString('ru-RU')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderList;
