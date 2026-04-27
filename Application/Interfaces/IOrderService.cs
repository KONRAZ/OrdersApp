using Application.DTOs;

namespace Application.Interfaces;

public interface IOrderService
{
    /// <summary>
    /// Создать заказ
    /// </summary>
    /// <param name="createOrderDto"></param>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    Task<OrderDto> CreateOrderAsync(CreateOrderDto createOrderDto, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все заказы
    /// </summary>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    Task<IEnumerable<OrderDto>> GetAllOrdersAsync(CancellationToken cancellationToken);

    /// <summary>
    /// Получитьзаказ по id
    /// </summary>
    /// <param name="id"></param>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    Task<OrderDto?> GetOrderByIdAsync(int id, CancellationToken cancellationToken);
}