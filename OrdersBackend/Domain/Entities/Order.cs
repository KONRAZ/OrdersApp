using System.ComponentModel.DataAnnotations.Schema;

namespace Domain.Entities;

/// <summary>
/// Заказ
/// </summary>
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

    /// <summary>
    /// .ctor
    /// </summary>
    public Order()
    {
    }

    /// <summary>
    /// .ctor
    /// </summary>
    /// <param name="senderCity"></param>
    /// <param name="senderAddress"></param>
    /// <param name="recipientCity"></param>
    /// <param name="recipientAddress"></param>
    /// <param name="weight"></param>
    /// <param name="pickupDate"></param>
    public Order(string senderCity, string senderAddress, string recipientCity, 
                string recipientAddress, decimal weight, DateTime pickupDate)
    {
        ValidateOrderData(senderCity, senderAddress, recipientCity, recipientAddress, weight, pickupDate);
        
        SenderCity = senderCity;
        SenderAddress = senderAddress;
        RecipientCity = recipientCity;
        RecipientAddress = recipientAddress;
        Weight = weight;
        PickupDate = pickupDate.Kind == DateTimeKind.Unspecified ? DateTime.SpecifyKind(pickupDate, DateTimeKind.Utc) : pickupDate.ToUniversalTime();
        CreatedAt = DateTime.UtcNow;
    }

    /// <summary>
    /// Валидация данных заказа
    /// </summary>
    private static void ValidateOrderData(string senderCity, string senderAddress, string recipientCity, 
                                        string recipientAddress, decimal weight, DateTime pickupDate)
    {
        if (senderCity == null)
            throw new ArgumentNullException(nameof(senderCity));
        if (senderAddress == null)
            throw new ArgumentNullException(nameof(senderAddress));
        if (recipientCity == null)
            throw new ArgumentNullException(nameof(recipientCity));
        if (recipientAddress == null)
            throw new ArgumentNullException(nameof(recipientAddress));
        
        if (string.IsNullOrWhiteSpace(senderCity))
            throw new ArgumentException("Sender city cannot be empty");
        if (string.IsNullOrWhiteSpace(senderAddress))
            throw new ArgumentException("Sender address cannot be empty");
        if (string.IsNullOrWhiteSpace(recipientCity))
            throw new ArgumentException("Recipient city cannot be empty");
        if (string.IsNullOrWhiteSpace(recipientAddress))
            throw new ArgumentException("Recipient address cannot be empty");
        
        if (weight <= 0)
            throw new ArgumentException("Weight must be positive");
        
        if (pickupDate.Date < DateTime.Today)
            throw new ArgumentException("Pickup date cannot be in the past");
    }

    // Устанавливаем номер заказа извне
    public void SetOrderNumber(long orderNumber)
    {
        OrderNumber = orderNumber;
    }
}
