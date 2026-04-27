using Domain.Entities;

namespace Tests.Entities;

public class OrderTests
{
    [Fact]
    public void Constructor_ValidParameters_ShouldCreateOrder()
    {
        // Arrange
        var senderCity = "Москва";
        var senderAddress = "ул. Тверская, 1";
        var recipientCity = "Санкт-Петербург";
        var recipientAddress = "ул. Невский, 1";
        var weight = 10.5m;
        var pickupDate = DateTime.UtcNow.AddDays(1);

        // Act
        var order = new Order(senderCity, senderAddress, recipientCity, recipientAddress, weight, pickupDate);

        // Assert
        Assert.Equal(senderCity, order.SenderCity);
        Assert.Equal(senderAddress, order.SenderAddress);
        Assert.Equal(recipientCity, order.RecipientCity);
        Assert.Equal(recipientAddress, order.RecipientAddress);
        Assert.Equal(weight, order.Weight);
        Assert.Equal(pickupDate, order.PickupDate);
        Assert.True(order.CreatedAt > DateTime.MinValue);
        Assert.Equal(0, order.OrderNumber); // Initially 0, will be set later
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void Constructor_EmptySenderCity_ShouldThrowArgumentException(string senderCity)
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentException>(() =>
            new Order(senderCity, "ул. Тверская, 1", "СПб", "ул. Невский, 1", 10.5m, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("Sender city cannot be empty", exception.Message);
    }

    [Fact]
    public void Constructor_NullSenderCity_ShouldThrowArgumentNullException()
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentNullException>(() =>
            new Order(null, "ул. Тверская, 1", "СПб", "ул. Невский, 1", 10.5m, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("senderCity", exception.ParamName);
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void Constructor_EmptySenderAddress_ShouldThrowArgumentException(string senderAddress)
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentException>(() =>
            new Order("Москва", senderAddress, "СПб", "ул. Невский, 1", 10.5m, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("Sender address cannot be empty", exception.Message);
    }

    [Fact]
    public void Constructor_NullSenderAddress_ShouldThrowArgumentNullException()
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentNullException>(() =>
            new Order("Москва", null, "СПб", "ул. Невский, 1", 10.5m, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("senderAddress", exception.ParamName);
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void Constructor_EmptyRecipientCity_ShouldThrowArgumentException(string recipientCity)
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentException>(() =>
            new Order("Москва", "ул. Тверская, 1", recipientCity, "ул. Невский, 1", 10.5m, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("Recipient city cannot be empty", exception.Message);
    }

    [Fact]
    public void Constructor_NullRecipientCity_ShouldThrowArgumentNullException()
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentNullException>(() =>
            new Order("Москва", "ул. Тверская, 1", null, "ул. Невский, 1", 10.5m, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("recipientCity", exception.ParamName);
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void Constructor_EmptyRecipientAddress_ShouldThrowArgumentException(string recipientAddress)
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentException>(() =>
            new Order("Москва", "ул. Тверская, 1", "СПб", recipientAddress, 10.5m, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("Recipient address cannot be empty", exception.Message);
    }

    [Fact]
    public void Constructor_NullRecipientAddress_ShouldThrowArgumentNullException()
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentNullException>(() =>
            new Order("Москва", "ул. Тверская, 1", "СПб", null, 10.5m, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("recipientAddress", exception.ParamName);
    }

    [Theory]
    [InlineData(-1)]
    [InlineData(0)]
    public void Constructor_NonPositiveWeight_ShouldThrowArgumentException(decimal weight)
    {
        // Arrange & Act & Assert
        var exception = Assert.Throws<ArgumentException>(() =>
            new Order("Москва", "ул. Тверская, 1", "СПб", "ул. Невский, 1", weight, DateTime.UtcNow.AddDays(1)));

        Assert.Equal("Weight must be positive", exception.Message);
    }

    [Fact]
    public void Constructor_PastPickupDate_ShouldThrowArgumentException()
    {
        // Arrange
        var pastDate = DateTime.UtcNow.AddDays(-1);

        // Act & Assert
        var exception = Assert.Throws<ArgumentException>(() =>
            new Order("Москва", "ул. Тверская, 1", "СПб", "ул. Невский, 1", 10.5m, pastDate));

        Assert.Equal("Pickup date cannot be in the past", exception.Message);
    }

    [Fact]
    public void SetOrderNumber_ValidNumber_ShouldSetOrderNumber()
    {
        // Arrange
        var order = new Order("Москва", "ул. Тверская, 1", "СПб", "ул. Невский, 1", 10.5m, DateTime.UtcNow.AddDays(1));
        var orderNumber = 12345L;

        // Act
        order.SetOrderNumber(orderNumber);

        // Assert
        Assert.Equal(orderNumber, order.OrderNumber);
    }

    [Fact]
    public void Constructor_PickupDateWithUnspecifiedKind_ShouldConvertToUtc()
    {
        // Arrange
        var pickupDate = DateTime.SpecifyKind(DateTime.UtcNow.AddDays(1), DateTimeKind.Unspecified);

        // Act
        var order = new Order("Москва", "ул. Тверская, 1", "СПб", "ул. Невский, 1", 10.5m, pickupDate);

        // Assert
        Assert.Equal(DateTimeKind.Utc, order.PickupDate.Kind);
    }

    [Fact]
    public void Constructor_PickupDateWithLocalKind_ShouldConvertToUtc()
    {
        // Arrange
        var pickupDate = DateTime.Now.AddDays(1); // Local kind

        // Act
        var order = new Order("Москва", "ул. Тверская, 1", "СПб", "ул. Невский, 1", 10.5m, pickupDate);

        // Assert
        Assert.Equal(DateTimeKind.Utc, order.PickupDate.Kind);
    }

    [Fact]
    public void Constructor_PickupDateWithUtcKind_ShouldKeepUtc()
    {
        // Arrange
        var pickupDate = DateTime.UtcNow.AddDays(1); // UTC kind

        // Act
        var order = new Order("Москва", "ул. Тверская, 1", "СПб", "ул. Невский, 1", 10.5m, pickupDate);

        // Assert
        Assert.Equal(DateTimeKind.Utc, order.PickupDate.Kind);
    }
}
