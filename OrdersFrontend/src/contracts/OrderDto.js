/**
 * DTO для заказа
 * Соответствует бэкенд контракту Application.DTOs.OrderDto
 */
export class OrderDto {
  /**
   * ID заказа
   * @type {number}
   */
  id;

  /**
   * Номер заказа
   * @type {number}
   */
  orderNumber;

  /**
   * Город отправителя
   * @type {string}
   */
  senderCity;

  /**
   * Адрес отправителя
   * @type {string}
   */
  senderAddress;

  /**
   * Город получателя
   * @type {string}
   */
  recipientCity;

  /**
   * Адрес получателя
   * @type {string}
   */
  recipientAddress;

  /**
   * Вес груза
   * @type {number}
   */
  weight;

  /**
   * Дата забора груза
   * @type {string} // ISO date string
   */
  pickupDate;

  /**
   * Дата создания заказа
   * @type {string} // ISO date string
   */
  createdAt;

  constructor(data = {}) {
    this.id = data.id || 0;
    this.orderNumber = data.orderNumber || 0;
    this.senderCity = data.senderCity || '';
    this.senderAddress = data.senderAddress || '';
    this.recipientCity = data.recipientCity || '';
    this.recipientAddress = data.recipientAddress || '';
    this.weight = data.weight || 0;
    this.pickupDate = data.pickupDate || '';
    this.createdAt = data.createdAt || '';
  }

  /**
   * Возвращает отформатированный номер заказа (ORD-00000000000001)
   * @returns {string}
   */
  get formattedOrderNumber() {
    return `ORD-${String(this.orderNumber).padStart(14, '0')}`;
  }

  /**
   * Возвращает дату в формате DD.MM.YYYY
   * @param {string} dateString - ISO дата
   * @returns {string}
   */
  static formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU');
  }

  /**
   * Возвращает отформатированную дату создания
   * @returns {string}
   */
  get formattedCreatedAt() {
    return OrderDto.formatDate(this.createdAt);
  }

  /**
   * Возвращает отформатированную дату забора
   * @returns {string}
   */
  get formattedPickupDate() {
    return OrderDto.formatDate(this.pickupDate);
  }

  /**
   * Создает CreateOrderDto из данных формы
   * @param {Object} formData - данные из формы
   * @returns {CreateOrderDto}
   */
  static fromFormData(formData) {
    return new CreateOrderDto({
      senderCity: formData.senderCity?.trim() || '',
      senderAddress: formData.senderAddress?.trim() || '',
      recipientCity: formData.recipientCity?.trim() || '',
      recipientAddress: formData.recipientAddress?.trim() || '',
      weight: parseFloat(formData.weight) || 0,
      pickupDate: formData.pickupDate || ''
    });
  }

  /**
   * Создает OrderDto из API ответа
   * @param {Object} apiData - данные от API
   * @returns {OrderDto}
   */
  static fromApiResponse(apiData) {
    return new OrderDto({
      id: apiData.id,
      orderNumber: apiData.orderNumber,
      senderCity: apiData.senderCity,
      senderAddress: apiData.senderAddress,
      recipientCity: apiData.recipientCity,
      recipientAddress: apiData.recipientAddress,
      weight: apiData.weight,
      pickupDate: apiData.pickupDate,
      createdAt: apiData.createdAt
    });
  }

  /**
   * Преобразует в JSON для отправки на API
   * @returns {Object}
   */
  toJSON() {
    return {
      id: this.id,
      orderNumber: this.orderNumber,
      senderCity: this.senderCity,
      senderAddress: this.senderAddress,
      recipientCity: this.recipientCity,
      recipientAddress: this.recipientAddress,
      weight: this.weight,
      pickupDate: this.pickupDate,
      createdAt: this.createdAt
    };
  }
}
