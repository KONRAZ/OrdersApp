using System.ComponentModel.DataAnnotations;

namespace Application.DTOs;

public class CreateOrderDto
{
    public string SenderCity { get; set; }

    public string SenderAddress { get; set; }

    public string RecipientCity { get; set; }

    public string RecipientAddress { get; set; }

    public decimal Weight { get; set; }

    public DateTime PickupDate { get; set; }
}
