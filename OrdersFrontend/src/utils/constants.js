// Константы для приложения
export const VALIDATION_RULES = {
  REQUIRED: 'required',
  MIN_LENGTH: 'minLength',
  MAX_LENGTH: 'maxLength',
  POSITIVE_NUMBER: 'positiveNumber',
  MAX_VALUE: 'maxValue'
};

export const ERROR_MESSAGES = {
  REQUIRED: 'Это поле обязательно для заполнения',
  INVALID_WEIGHT: 'Вес должен быть положительным числом',
  INVALID_DATE: 'Выберите корректную дату',
  NETWORK_ERROR: 'Ошибка сети. Проверьте подключение к интернету',
  SERVER_ERROR: 'Ошибка сервера. Попробуйте позже'
};

export const NOTIFICATION_DURATION = 5000; // 5 секунд для всплывашки с ошибкой
