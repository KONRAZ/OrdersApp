import React, { useEffect, useState } from 'react';
import styles from './Notification.module.css';

const Notification = ({ 
  message, 
  duration = 5000, 
  onClose,
  visible = true 
}) => {
  const [isVisible, setIsVisible] = useState(visible);

  useEffect(() => {
    if (visible && duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          onClose?.();
        }, 300); // Время для анимации fadeOut
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible, duration, onClose]);

  const notificationClasses = [
    styles.notification,
    isVisible ? styles.visible : styles.hidden
  ].filter(Boolean).join(' ');

  return (
    <div className={notificationClasses}>
      <div className={styles.content}>
        <span className={styles.message}>{message}</span>
        <button 
          className={styles.closeButton}
          onClick={() => {
            setIsVisible(false);
            setTimeout(() => onClose?.(), 300);
          }}
          aria-label="Закрыть уведомление"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Notification;
