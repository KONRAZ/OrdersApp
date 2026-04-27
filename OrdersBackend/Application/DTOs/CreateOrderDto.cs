using System.ComponentModel.DataAnnotations;

namespace Application.DTOs;

/// <summary>
/// DTO для создания заказа
/// </summary>
public class CreateOrderDto
{
    /// <summary>
    /// Город отправителя
    /// </summary>
    [Required(ErrorMessage = "Город отправителя обязателен")]
    [StringLength(100, ErrorMessage = "Город отправителя не должен превышать 100 символов")]
    public string SenderCity { get; set; }

    /// <summary>
    /// Адрес отправителя
    /// </summary>
    [Required(ErrorMessage = "Адрес отправителя обязателен")]
    [StringLength(500, ErrorMessage = "Адрес отправителя не должен превышать 500 символов")]
    public string SenderAddress { get; set; }

    /// <summary>
    /// Город получателя
    /// </summary>
    [Required(ErrorMessage = "Город получателя обязателен")]
    [StringLength(100, ErrorMessage = "Город получателя не должен превышать 100 символов")]
    public string RecipientCity { get; set; }

    /// <summary>
    /// Адрес получателя
    /// </summary>
    [Required(ErrorMessage = "Адрес получателя обязателен")]
    [StringLength(500, ErrorMessage = "Адрес получателя не должен превышать 500 символов")]
    public string RecipientAddress { get; set; }

    /// <summary>
    /// Вес груза
    /// </summary>
    [Required(ErrorMessage = "Вес груза обязателен")]
    [Range(0.01, 1000000, ErrorMessage = "Вес должен быть в диапазоне от 0.01 до 1000000")]
    public decimal Weight { get; set; }
    
    /// <summary>
    /// Дата забора груза
    /// </summary>
    [Required(ErrorMessage = "Дата забора груза обязательна")]
    public DateTime PickupDate { get; set; }
}
