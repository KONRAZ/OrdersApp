using Application.DTOs;

namespace Application.Interfaces;

public interface IOrderService
{
    /// <summary>
    /// Создать заказ
    /// </summary>
    /// <param name="createOrderDto"></param>
    /// <returns></returns>
    Task<OrderDto> CreateOrderAsync(CreateOrderDto createOrderDto);
    
    /// <summary>
    /// Получить все заказы
    /// </summary>
    /// <returns></returns>
    Task<IEnumerable<OrderDto>> GetAllOrdersAsync();
    
    /// <summary>
    /// Получитьзаказ по id
    /// </summary>
    /// <param name="id"></param>
    /// <returns></returns>
    Task<OrderDto?> GetOrderByIdAsync(int id);
}