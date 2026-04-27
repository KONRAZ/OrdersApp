import React from 'react';
import styles from './OrderForm.module.css';

const OrderForm = ({ 
  mode = 'create', // 'create', 'view' или 'empty'
  orderData = {},
  onSave,
  loading = false 
}) => {
  const isReadOnly = mode === 'view';

  const getTitle = () => {
    switch (mode) {
      case 'create':
        return 'Создание заказа';
      case 'view':
        return 'Просмотр заказа';
      case 'empty':
      default:
        return 'Выберите заказ для просмотра';
    }
  };

  const getContent = () => {
    switch (mode) {
      case 'create':
        return (
          <div className={styles.createForm}>
            <p>Форма создания заказа будет реализована на следующем этапе</p>
          </div>
        );
      case 'view':
        return (
          <div className={styles.viewForm}>
            <p>Форма просмотра заказа будет реализована на следующем этапе</p>
          </div>
        );
      case 'empty':
      default:
        return (
          <div className={styles.emptyForm}>
            <p>Выберите заказ из списка для просмотра деталей</p>
            <p>или нажмите "Создать заказ" для нового заказа</p>
          </div>
        );
    }
  };

  return (
    <div className={styles.orderForm}>
      <div className={styles.header}>
        <h2 className={styles.title}>{getTitle()}</h2>
      </div>
      
      <div className={styles.formContainer}>
        {getContent()}
      </div>
    </div>
  );
};

export default OrderForm;
