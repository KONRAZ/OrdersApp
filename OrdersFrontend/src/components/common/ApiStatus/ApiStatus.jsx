import React, { useState, useEffect } from 'react';
import orderService from '../../../services/orderService';
import styles from './ApiStatus.module.css';

const ApiStatus = () => {
  const [isApiAvailable, setIsApiAvailable] = useState(null);
  const [isChecking, setIsChecking] = useState(true);

  const checkApiStatus = async () => {
    try {
      setIsChecking(true);
      const available = await orderService.checkApiAvailability();
      setIsApiAvailable(available);
    } catch (error) {
      setIsApiAvailable(false);
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    checkApiStatus();
    
    // Проверяем статус каждые 30 секунд
    const interval = setInterval(checkApiStatus, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (isChecking) {
    return (
      <div className={styles.apiStatus}>
        <div className={styles.statusIndicator}>
          <div className={styles.spinner}></div>
          <span className={styles.statusText}>Проверка подключения к API...</span>
        </div>
      </div>
    );
  }

  if (isApiAvailable === null) {
    return null;
  }

  return (
    <div className={styles.apiStatus}>
      <div className={`${styles.statusIndicator} ${isApiAvailable ? styles.online : styles.offline}`}>
        <div className={styles.statusDot}></div>
        <span className={styles.statusText}>
          {isApiAvailable ? 'API онлайн' : 'API недоступен'}
        </span>
      </div>
    </div>
  );
};

export default ApiStatus;
