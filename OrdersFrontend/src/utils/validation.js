import { ERROR_MESSAGES, VALIDATION_RULES } from './constants';

export const validateField = (value, rules) => {
  const errors = [];

  for (const rule of rules) {
    switch (rule.type) {
      case VALIDATION_RULES.REQUIRED:
        if (!value || value.toString().trim() === '') {
          errors.push(ERROR_MESSAGES.REQUIRED);
        }
        break;

      case VALIDATION_RULES.MIN_LENGTH:
        if (value && value.toString().length < rule.value) {
          errors.push(`Минимальная длина: ${rule.value} символов`);
        }
        break;

      case VALIDATION_RULES.MAX_LENGTH:
        if (value && value.toString().length > rule.value) {
          errors.push(`Максимальная длина: ${rule.value} символов`);
        }
        break;

      case VALIDATION_RULES.EMAIL:
        // Email не используется в данном приложении
        break;

      case VALIDATION_RULES.PHONE:
        // Телефон не используется в данном приложении
        break;

      case VALIDATION_RULES.POSITIVE_NUMBER:
        const num = parseFloat(value);
        if (isNaN(num) || num <= 0) {
          errors.push(ERROR_MESSAGES.INVALID_WEIGHT);
        }
        break;

      case VALIDATION_RULES.MAX_VALUE:
        const maxNum = parseFloat(value);
        if (!isNaN(maxNum) && maxNum > rule.value) {
          errors.push(`Значение не должно превышать ${rule.value}`);
        }
        break;

      default:
        break;
    }
  }

  return errors;
};

export const validateOrderForm = (formData) => {
  const errors = {};

  // Валидация города отправителя
  const senderCityErrors = validateField(formData.senderCity, [
    { type: VALIDATION_RULES.REQUIRED },
    { type: VALIDATION_RULES.MIN_LENGTH, value: 2 },
    { type: VALIDATION_RULES.MAX_LENGTH, value: 50 }
  ]);
  if (senderCityErrors.length > 0) {
    errors.senderCity = senderCityErrors;
  }

  // Валидация адреса отправителя
  const senderAddressErrors = validateField(formData.senderAddress, [
    { type: VALIDATION_RULES.REQUIRED },
    { type: VALIDATION_RULES.MIN_LENGTH, value: 5 },
    { type: VALIDATION_RULES.MAX_LENGTH, value: 200 }
  ]);
  if (senderAddressErrors.length > 0) {
    errors.senderAddress = senderAddressErrors;
  }

  // Валидация города получателя
  const recipientCityErrors = validateField(formData.recipientCity, [
    { type: VALIDATION_RULES.REQUIRED },
    { type: VALIDATION_RULES.MIN_LENGTH, value: 2 },
    { type: VALIDATION_RULES.MAX_LENGTH, value: 50 }
  ]);
  if (recipientCityErrors.length > 0) {
    errors.recipientCity = recipientCityErrors;
  }

  // Валидация адреса получателя
  const recipientAddressErrors = validateField(formData.recipientAddress, [
    { type: VALIDATION_RULES.REQUIRED },
    { type: VALIDATION_RULES.MIN_LENGTH, value: 5 },
    { type: VALIDATION_RULES.MAX_LENGTH, value: 200 }
  ]);
  if (recipientAddressErrors.length > 0) {
    errors.recipientAddress = recipientAddressErrors;
  }

  // Валидация веса груза
  const weightErrors = validateField(formData.weight, [
    { type: VALIDATION_RULES.REQUIRED },
    { type: VALIDATION_RULES.POSITIVE_NUMBER },
    { type: VALIDATION_RULES.MAX_VALUE, value: 1000000 }
  ]);
  if (weightErrors.length > 0) {
    errors.weight = weightErrors;
  }

  // Валидация даты забора
  const pickupDateErrors = validateField(formData.pickupDate, [
    { type: VALIDATION_RULES.REQUIRED }
  ]);
  if (pickupDateErrors.length > 0) {
    errors.pickupDate = pickupDateErrors;
  } else if (formData.pickupDate) {
    // Проверка, что дата не в прошлом (сегодня разрешена)
    const pickupDate = new Date(formData.pickupDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (pickupDate < today) {
      errors.pickupDate = ['Дата забора не может быть в прошлом'];
    }
    // Разрешаем сегодняшнюю и будущую даты
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU');
};
