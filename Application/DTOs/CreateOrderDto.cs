using System.ComponentModel.DataAnnotations;

namespace Application.DTOs;

public class CreateOrderDto
{
    [Required(ErrorMessage = "Город отправителя обязателен")]
    [StringLength(100, ErrorMessage = "Город отправителя не должен превышать 100 символов")]
    public string SenderCity { get; set; }

    [Required(ErrorMessage = "Адрес отправителя обязателен")]
    [StringLength(500, ErrorMessage = "Адрес отправителя не должен превышать 500 символов")]
    public string SenderAddress { get; set; }

    [Required(ErrorMessage = "Город получателя обязателен")]
    [StringLength(100, ErrorMessage = "Город получателя не должен превышать 100 символов")]
    public string RecipientCity { get; set; }

    [Required(ErrorMessage = "Адрес получателя обязателен")]
    [StringLength(500, ErrorMessage = "Адрес получателя не должен превышать 500 символов")]
    public string RecipientAddress { get; set; }

    [Required(ErrorMessage = "Вес груза обязателен")]
    [Range(0.01, 1000000, ErrorMessage = "Вес должен быть в диапазоне от 0.01 до 1000000")]
    public decimal Weight { get; set; }
    
    [Required(ErrorMessage = "Дата забора груза обязательна")]
    public DateTime PickupDate { get; set; }
}
