/**
 * DTO для создания заказа
 * Соответствует бэкенд контракту Application.DTOs.CreateOrderDto
 */
export class CreateOrderDto {
  /**
   * Город отправителя (обязателен, max 100 символов)
   * @type {string}
   */
  senderCity;

  /**
   * Адрес отправителя (обязателен, max 500 символов)
   * @type {string}
   */
  senderAddress;

  /**
   * Город получателя (обязателен, max 100 символов)
   * @type {string}
   */
  recipientCity;

  /**
   * Адрес получателя (обязателен, max 500 символов)
   * @type {string}
   */
  recipientAddress;

  /**
   * Вес груза (обязателен, 0.01 - 1000000)
   * @type {number}
   */
  weight;

  /**
   * Дата забора груза (обязательна)
   * @type {string} // ISO date string
   */
  pickupDate;

  constructor(data = {}) {
    this.senderCity = data.senderCity || '';
    this.senderAddress = data.senderAddress || '';
    this.recipientCity = data.recipientCity || '';
    this.recipientAddress = data.recipientAddress || '';
    this.weight = data.weight || 0;
    this.pickupDate = data.pickupDate || '';
  }

  /**
   * Валидация DTO согласно правилам бэкенда
   * @returns {Object} { isValid: boolean, errors: Object }
   */
  validate() {
    const errors = {};

    // Город отправителя
    if (!this.senderCity || this.senderCity.trim().length === 0) {
      errors.senderCity = ['Город отправителя обязателен'];
    } else if (this.senderCity.length > 100) {
      errors.senderCity = ['Город отправителя не должен превышать 100 символов'];
    }

    // Адрес отправителя
    if (!this.senderAddress || this.senderAddress.trim().length === 0) {
      errors.senderAddress = ['Адрес отправителя обязателен'];
    } else if (this.senderAddress.length > 500) {
      errors.senderAddress = ['Адрес отправителя не должен превышать 500 символов'];
    }

    // Город получателя
    if (!this.recipientCity || this.recipientCity.trim().length === 0) {
      errors.recipientCity = ['Город получателя обязателен'];
    } else if (this.recipientCity.length > 100) {
      errors.recipientCity = ['Город получателя не должен превышать 100 символов'];
    }

    // Адрес получателя
    if (!this.recipientAddress || this.recipientAddress.trim().length === 0) {
      errors.recipientAddress = ['Адрес получателя обязателен'];
    } else if (this.recipientAddress.length > 500) {
      errors.recipientAddress = ['Адрес получателя не должен превышать 500 символов'];
    }

    // Вес груза
    const weightNum = parseFloat(this.weight);
    if (this.weight === null || this.weight === undefined || this.weight === '' || isNaN(weightNum) || weightNum <= 0) {
      errors.weight = ['Вес груза обязателен'];
    } else if (weightNum < 0.01 || weightNum > 1000000) {
      errors.weight = ['Вес должен быть в диапазоне от 0.01 до 1000000'];
    }

    // Дата забора груза
    if (!this.pickupDate) {
      errors.pickupDate = ['Дата забора груза обязательна'];
    } else {
      const pickupDate = new Date(this.pickupDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Убираем время для сравнения только дат
      
      if (pickupDate < today) {
        errors.pickupDate = ['Дата забора не может быть в прошлом'];
      }
      // Разрешаем сегодняшнюю и будущую даты
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * Преобразует в JSON для отправки на API
   * @returns {Object}
   */
  toJSON() {
    return {
      senderCity: this.senderCity,
      senderAddress: this.senderAddress,
      recipientCity: this.recipientCity,
      recipientAddress: this.recipientAddress,
      weight: this.weight,
      pickupDate: this.pickupDate
    };
  }
}
