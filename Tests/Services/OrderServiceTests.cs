using Application.DTOs;
using Application.Interfaces;
using Application.Services;
using Domain.Entities;
using Infrastructure.Repositories;
using Moq;

namespace Tests.Services;

public class OrderServiceTests
{
    private readonly Mock<IOrderRepository> _orderRepositoryMock;
    private readonly OrderService _orderService;

    public OrderServiceTests()
    {
        _orderRepositoryMock = new Mock<IOrderRepository>();
        _orderService = new OrderService(_orderRepositoryMock.Object);
    }

    [Fact]
    public async Task CreateOrderAsync_ValidOrder_ShouldReturnOrderDto()
    {
        // Arrange
        var createOrderDto = new CreateOrderDto
        {
            SenderCity = "Москва",
            SenderAddress = "ул. Тверская, 1",
            RecipientCity = "Санкт-Петербург",
            RecipientAddress = "ул. Невский, 1",
            Weight = 10.5m,
            PickupDate = DateTime.UtcNow.AddDays(1)
        };

        var expectedOrder = new Order(
            createOrderDto.SenderCity,
            createOrderDto.SenderAddress,
            createOrderDto.RecipientCity,
            createOrderDto.RecipientAddress,
            createOrderDto.Weight,
            createOrderDto.PickupDate
        );

        // Мокируем генерацию номера заказа и добавление
        _orderRepositoryMock.Setup(r => r.AddAsync(It.IsAny<Order>(), It.IsAny<CancellationToken>()))
            .ReturnsAsync(expectedOrder);

        // Act
        var result = await _orderService.CreateOrderAsync(createOrderDto, CancellationToken.None);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(createOrderDto.SenderCity, result.SenderCity);
        Assert.Equal(createOrderDto.SenderAddress, result.SenderAddress);
        Assert.Equal(createOrderDto.RecipientCity, result.RecipientCity);
        Assert.Equal(createOrderDto.RecipientAddress, result.RecipientAddress);
        Assert.Equal(createOrderDto.Weight, result.Weight);
        Assert.Equal(createOrderDto.PickupDate, result.PickupDate);

        _orderRepositoryMock.Verify(r => r.AddAsync(It.IsAny<Order>(), It.IsAny<CancellationToken>()), Times.Once);
    }

    [Fact]
    public async Task CreateOrderAsync_RepositoryThrowsException_ShouldPropagateException()
    {
        // Arrange
        var createOrderDto = new CreateOrderDto
        {
            SenderCity = "Москва",
            SenderAddress = "ул. Тверская, 1",
            RecipientCity = "Санкт-Петербург",
            RecipientAddress = "ул. Невский, 1",
            Weight = 10.5m,
            PickupDate = DateTime.UtcNow.AddDays(1)
        };

        _orderRepositoryMock.Setup(r => r.AddAsync(It.IsAny<Order>(), It.IsAny<CancellationToken>()))
            .ThrowsAsync(new ArgumentException("Test exception"));

        // Act & Assert
        var exception = await Assert.ThrowsAsync<ArgumentException>(
            () => _orderService.CreateOrderAsync(createOrderDto, CancellationToken.None));

        Assert.Equal("Test exception", exception.Message);
    }

    [Fact]
    public async Task GetAllOrdersAsync_ShouldReturnAllOrders()
    {
        // Arrange
        var orders = new List<Order>
        {
            new Order("Город1", "Адрес1", "Город2", "Адрес2", 5.0m, DateTime.UtcNow.AddDays(1)),
            new Order("Город3", "Адрес3", "Город4", "Адрес4", 7.5m, DateTime.UtcNow.AddDays(2))
        };

        _orderRepositoryMock.Setup(r => r.GetAllAsync(It.IsAny<CancellationToken>()))
            .ReturnsAsync(orders);

        // Act
        var result = await _orderService.GetAllOrdersAsync(CancellationToken.None);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(2, result.Count());
        _orderRepositoryMock.Verify(r => r.GetAllAsync(It.IsAny<CancellationToken>()), Times.Once);
    }

    [Fact]
    public async Task GetOrderByIdAsync_ExistingOrder_ShouldReturnOrderDto()
    {
        // Arrange
        var order = new Order("Москва", "ул. Тверская, 1", "СПб", "ул. Невский, 1", 10.5m, DateTime.UtcNow.AddDays(1));

        _orderRepositoryMock.Setup(r => r.GetByIdAsync(1, It.IsAny<CancellationToken>()))
            .ReturnsAsync(order);

        // Act
        var result = await _orderService.GetOrderByIdAsync(1, CancellationToken.None);

        // Assert
        Assert.NotNull(result);
        Assert.Equal("Москва", result.SenderCity);
        _orderRepositoryMock.Verify(r => r.GetByIdAsync(1, It.IsAny<CancellationToken>()), Times.Once);
    }

    [Fact]
    public async Task GetOrderByIdAsync_NonExistingOrder_ShouldReturnNull()
    {
        // Arrange
        _orderRepositoryMock.Setup(r => r.GetByIdAsync(999, It.IsAny<CancellationToken>()))
            .ReturnsAsync((Order?)null);

        // Act
        var result = await _orderService.GetOrderByIdAsync(999, CancellationToken.None);

        // Assert
        Assert.Null(result);
        _orderRepositoryMock.Verify(r => r.GetByIdAsync(999, It.IsAny<CancellationToken>()), Times.Once);
    }
}
