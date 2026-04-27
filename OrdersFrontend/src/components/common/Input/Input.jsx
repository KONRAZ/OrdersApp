import React from 'react';
import styles from './Input.module.css';

const Input = ({ 
  label,
  error,
  required = false,
  className = '',
  ...props 
}) => {
  const inputClasses = [
    styles.input,
    error && styles.error,
    className
  ].filter(Boolean).join(' ');

  const containerClasses = [
    styles.container,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {label && (
        <label className={styles.label} htmlFor={props.id}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <input
        className={inputClasses}
        {...props}
      />
      {error && (
        <span className={styles.errorText}>
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
