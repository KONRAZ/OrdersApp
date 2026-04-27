using System.ComponentModel.DataAnnotations.Schema;

namespace Domain.Entities;

[Table("order")]
public class Order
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
    /// Город отправителя
    /// </summary>
    public string SenderCity { get; set; }
    
    /// <summary>
    /// Адрес отправителя
    /// </summary>
    public string SenderAddress { get; set; }
    
    /// <summary>
    /// Город получателя
    /// </summary>
    public string RecipientCity { get; set; }
    
    /// <summary>
    /// Адрес получателя
    /// </summary>
    public string RecipientAddress { get; set; }
    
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

    public Order(string senderCity, string senderAddress, string recipientCity, 
                string recipientAddress, decimal weight, DateTime pickupDate)
    {
        SenderCity = senderCity ?? throw new ArgumentNullException(nameof(senderCity));
        SenderAddress = senderAddress ?? throw new ArgumentNullException(nameof(senderAddress));
        RecipientCity = recipientCity ?? throw new ArgumentNullException(nameof(recipientCity));
        RecipientAddress = recipientAddress ?? throw new ArgumentNullException(nameof(recipientAddress));
        
        if (string.IsNullOrWhiteSpace(SenderCity))
            throw new ArgumentException("Sender city cannot be empty", nameof(senderCity));
        if (string.IsNullOrWhiteSpace(SenderAddress))
            throw new ArgumentException("Sender address cannot be empty", nameof(senderAddress));
        if (string.IsNullOrWhiteSpace(RecipientCity))
            throw new ArgumentException("Recipient city cannot be empty", nameof(recipientCity));
        if (string.IsNullOrWhiteSpace(RecipientAddress))
            throw new ArgumentException("Recipient address cannot be empty", nameof(recipientAddress));
        
        if (weight <= 0)
            throw new ArgumentException("Weight must be positive", nameof(weight));
        
        if (pickupDate < DateTime.UtcNow)
            throw new ArgumentException("Pickup date cannot be in the past", nameof(pickupDate));
        
        Weight = weight;
        PickupDate = pickupDate;
        CreatedAt = DateTime.UtcNow;
    }

    // Устанавливаем номер заказа извне
    public void SetOrderNumber(long orderNumber)
    {
        OrderNumber = orderNumber;
    }
}
