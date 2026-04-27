using Application.DTOs;
using Application.Interfaces;
using Domain.Entities;
using Infrastructure.Repositories;

namespace Application.Services;

public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepository;

    public OrderService(IOrderRepository orderRepository)
    {
        _orderRepository = orderRepository;
    }

    public async Task<OrderDto> CreateOrderAsync(CreateOrderDto createOrderDto)
    {
        // Генерируем номер заказа
        var orderNumber = await _orderRepository.GenerateOrderNumber();
        
        var order = new Order(
            createOrderDto.SenderCity,
            createOrderDto.SenderAddress,
            createOrderDto.RecipientCity,
            createOrderDto.RecipientAddress,
            createOrderDto.Weight,
            createOrderDto.PickupDate
        );
        
        // Устанавливаем номер заказа
        order.SetOrderNumber(orderNumber);

        var createdOrder = await _orderRepository.AddAsync(order);

        return MapToOrderDto(createdOrder);
    }

    public async Task<IEnumerable<OrderDto>> GetAllOrdersAsync()
    {
        var orders = await _orderRepository.GetAllAsync();
        return orders.Select(MapToOrderDto);
    }

    public async Task<OrderDto?> GetOrderByIdAsync(int id)
    {
        var order = await _orderRepository.GetByIdAsync(id);
        return order != null ? MapToOrderDto(order) : null;
    }

    private static OrderDto MapToOrderDto(Order order)
    {
        return new OrderDto
        {
            Id = order.Id,
            OrderNumber = order.OrderNumber,
            SenderCity = order.SenderCity,
            SenderAddress = order.SenderAddress,
            RecipientCity = order.RecipientCity,
            RecipientAddress = order.RecipientAddress,
            Weight = order.Weight,
            PickupDate = order.PickupDate,
            CreatedAt = order.CreatedAt
        };
    }
}