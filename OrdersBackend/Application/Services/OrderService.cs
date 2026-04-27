using Application.DTOs;
using Application.Interfaces;
using Domain.Entities;
using Infrastructure.Repositories;

namespace Application.Services;

/// <inheritdoc cref="IOrderService"/>
public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepository;

    /// <summary>
    /// .ctor
    /// </summary>
    /// <param name="orderRepository"></param>
    public OrderService(IOrderRepository orderRepository)
    {
        _orderRepository = orderRepository;
    }

    /// <inheritdoc/>
    public async Task<OrderDto> CreateOrderAsync(CreateOrderDto createOrderDto, CancellationToken cancellationToken)
    {
        var order = new Order(
            createOrderDto.SenderCity,
            createOrderDto.SenderAddress,
            createOrderDto.RecipientCity,
            createOrderDto.RecipientAddress,
            createOrderDto.Weight,
            createOrderDto.PickupDate
        );

        var createdOrder = await _orderRepository.AddAsync(order, cancellationToken);

        return MapToOrderDto(createdOrder);
    }

    /// <inheritdoc/>
    public async Task<IEnumerable<OrderDto>> GetAllOrdersAsync(CancellationToken cancellationToken)
    {
        var orders = await _orderRepository.GetAllAsync(cancellationToken);
        return orders.Select(MapToOrderDto);
    }

    /// <inheritdoc/>
    public async Task<OrderDto?> GetOrderByIdAsync(int id, CancellationToken cancellationToken)
    {
        var order = await _orderRepository.GetByIdAsync(id, cancellationToken);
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