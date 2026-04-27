import React, { useState, useEffect } from 'react';
import Input from '../common/Input/Input';
import Button from '../common/Button/Button';
import Notification from '../common/Notification/Notification';
import { validateOrderForm } from '../../utils/validation';
import { NOTIFICATION_DURATION } from '../../utils/constants';
import styles from './OrderForm.module.css';

const OrderForm = ({ 
  mode = 'create', // 'create', 'view' или 'empty'
  orderData = {},
  onSave,
  loading = false 
}) => {
  const [formData, setFormData] = useState({
    senderCity: '',
    senderAddress: '',
    recipientCity: '',
    recipientAddress: '',
    weight: '',
    pickupDate: ''
  });
  
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Сброс формы при смене режима на создание
  useEffect(() => {
    if (mode === 'create') {
      setFormData({
        senderCity: '',
        senderAddress: '',
        recipientCity: '',
        recipientAddress: '',
        weight: '',
        pickupDate: ''
      });
      setErrors({});
    }
  }, [mode]);

  // Обработчик изменения полей формы
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Сброс ошибки для поля при изменении
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Показать уведомление
  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, NOTIFICATION_DURATION);
  };

  // Обработчик отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Валидация формы
    const validation = validateOrderForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      
      // Показываем первую ошибку с указанием поля
      const firstField = Object.keys(validation.errors)[0];
      const firstError = validation.errors[firstField][0];
      
      // Получаем название поля из label формы
        const fieldLabels = {
          senderCity: 'Город отправителя',
          senderAddress: 'Адрес отправителя', 
          recipientCity: 'Город получателя',
          recipientAddress: 'Адрес получателя',
          weight: 'Вес груза',
          pickupDate: 'Дата забора груза'
        };
        
        const fieldLabel = fieldLabels[firstField] || firstField;
        showNotification(`${fieldLabel}: ${firstError}`);
      
      // Скролл к первому полю с ошибкой
      setTimeout(() => {
        const errorField = document.getElementById(firstField);
        if (errorField) {
          errorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
          errorField.focus();
        }
      }, 100);
      
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Подготовка данных для отправки
      const orderDataToSave = {
        ...formData,
        weight: parseFloat(formData.weight)
      };
      
      await onSave(orderDataToSave);
      
      // Успешное сохранение - форма закроется через родительский компонент
    } catch (error) {
      // Обработка ошибок от API
      if (error.response?.status === 400 && error.response?.data?.errors) {
        // Серверные ошибки валидации
        const serverErrors = error.response.data.errors;
        setErrors(serverErrors);
        
        // Показываем первую ошибку
        const firstError = Object.values(serverErrors)[0];
        if (firstError && firstError.length > 0) {
          showNotification(firstError[0]);
        }
      } else {
        // Другие ошибки
        showNotification(error.message || 'Ошибка при создании заказа');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <form className={styles.createForm} onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              <Input
                id="senderCity"
                name="senderCity"
                label="Город отправителя"
                value={formData.senderCity}
                onChange={handleInputChange}
                error={errors.senderCity?.[0]}
                required
                disabled={isSubmitting}
              />
              
              <Input
                id="senderAddress"
                name="senderAddress"
                label="Адрес отправителя"
                value={formData.senderAddress}
                onChange={handleInputChange}
                error={errors.senderAddress?.[0]}
                required
                disabled={isSubmitting}
              />
              
              <Input
                id="recipientCity"
                name="recipientCity"
                label="Город получателя"
                value={formData.recipientCity}
                onChange={handleInputChange}
                error={errors.recipientCity?.[0]}
                required
                disabled={isSubmitting}
              />
              
              <Input
                id="recipientAddress"
                name="recipientAddress"
                label="Адрес получателя"
                value={formData.recipientAddress}
                onChange={handleInputChange}
                error={errors.recipientAddress?.[0]}
                required
                disabled={isSubmitting}
              />
              
              <Input
                id="weight"
                name="weight"
                label="Вес груза (кг)"
                type="number"
                step="0.1"
                min="0.1"
                value={formData.weight}
                onChange={handleInputChange}
                error={errors.weight?.[0]}
                required
                disabled={isSubmitting}
              />
              
              <Input
                id="pickupDate"
                name="pickupDate"
                label="Дата забора груза"
                type="date"
                min={new Date().toISOString().split('T')[0]} // Минимальная дата - сегодня
                value={formData.pickupDate}
                onChange={handleInputChange}
                error={errors.pickupDate?.[0]}
                required
                disabled={isSubmitting}
              />
            </div>
            
            <div className={styles.formActions}>
              <Button
                type="submit"
                loading={isSubmitting || loading}
                disabled={isSubmitting || loading}
              >
                Сохранить заказ
              </Button>
            </div>
          </form>
        );
      case 'view':
        return (
          <div className={styles.viewForm}>
            {orderData && Object.keys(orderData).length > 0 ? (
              <div className={styles.orderDetails}>
                <div className={styles.orderInfo}>
                  <div className={styles.infoHeader}>
                    <h3 className={styles.orderNumber}>{orderData.formattedOrderNumber}</h3>
                    <span className={styles.orderStatus}>Создан</span>
                  </div>
                  <div className={styles.infoDates}>
                    <div className={styles.dateItem}>
                      <span className={styles.dateLabel}>Дата создания:</span>
                      <span className={styles.dateValue}>
                        {orderData.formattedCreatedAt}
                      </span>
                    </div>
                    <div className={styles.dateItem}>
                      <span className={styles.dateLabel}>Дата забора:</span>
                      <span className={styles.dateValue}>
                        {orderData.formattedPickupDate}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className={styles.routeInfo}>
                  <h4 className={styles.sectionTitle}>Маршрут доставки</h4>
                  <div className={styles.routeGrid}>
                    <div className={styles.location}>
                      <div className={styles.locationHeader}>
                        <span className={styles.locationIcon}>📍</span>
                        <span className={styles.locationTitle}>Отправитель</span>
                      </div>
                      <div className={styles.locationDetails}>
                        <div className={styles.city}>{orderData.senderCity}</div>
                        <div className={styles.address}>{orderData.senderAddress}</div>
                      </div>
                    </div>
                    
                    <div className={styles.routeArrow}>
                      <span className={styles.arrow}>→</span>
                    </div>
                    
                    <div className={styles.location}>
                      <div className={styles.locationHeader}>
                        <span className={styles.locationIcon}>📍</span>
                        <span className={styles.locationTitle}>Получатель</span>
                      </div>
                      <div className={styles.locationDetails}>
                        <div className={styles.city}>{orderData.recipientCity}</div>
                        <div className={styles.address}>{orderData.recipientAddress}</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className={styles.cargoInfo}>
                  <h4 className={styles.sectionTitle}>Информация о грузе</h4>
                  <div className={styles.cargoDetails}>
                    <div className={styles.cargoItem}>
                      <span className={styles.cargoLabel}>Вес груза:</span>
                      <span className={styles.cargoValue}>{orderData.weight} кг</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.emptyForm}>
                <p>Данные заказа не загружены</p>
              </div>
            )}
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
      
      {notification && (
        <Notification
          message={notification}
          duration={NOTIFICATION_DURATION}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};

export default OrderForm;
