namespace Application.DTOs;

public class OrderDto
{
    /// <summary>
    /// ID заказа
    /// </summary>
    public int Id { get; set; }
    
    /// <summary>
    /// Номер заказа
    /// </summary>
    public long OrderNumber { get; set; }
    
    /// <summary>
    /// Номер заказа в текстовом формате
    /// </summary>
    public string FormattedOrderNumber => $"ORD-{OrderNumber:D14}";
    
    /// <summary>
    /// Город отправителя
    /// </summary>
    public string SenderCity { get; set; } = string.Empty;
    
    /// <summary>
    /// Адрес отправителя
    /// </summary>
    public string SenderAddress { get; set; } = string.Empty;
    
    /// <summary>
    /// Город получателя
    /// </summary>
    public string RecipientCity { get; set; } = string.Empty;
    
    /// <summary>
    /// Адрес получателя
    /// </summary>
    public string RecipientAddress { get; set; } = string.Empty;
    
    /// <summary>
    /// Вес груза
    /// </summary>
    public decimal Weight { get; set; }
    
    /// <summary>
    /// Дата забора груза
    /// </summary>
    public DateTime PickupDate { get; set; }
    
    /// <summary>
    /// Дата записи
    /// </summary>
    public DateTime CreatedAt { get; set; }
}