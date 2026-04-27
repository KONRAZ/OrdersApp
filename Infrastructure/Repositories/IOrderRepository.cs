using Domain.Entities;

namespace Infrastructure.Repositories;

/// <summary>
/// Репозиторий для работы с заказами
/// </summary>
public interface IOrderRepository
{
    /// <summary>
    /// Добавить Заказ
    /// </summary>
    /// <param name="order"></param>
    /// <returns></returns>
    Task<Order> AddAsync(Order order);
    
    /// <summary>
    /// Получить заказ по id
    /// </summary>
    /// <param name="id"></param>
    /// <returns></returns>
    Task<Order?> GetByIdAsync(int id);
    
    /// <summary>
    /// Получить все заказы
    /// TODO таскать заказытолько за ограниченный интервал или с пагинацией, иначе риск OOM
    /// </summary>
    /// <returns></returns>
    Task<IEnumerable<Order>> GetAllAsync();

    /// <summary>
    /// Генерация номера заказа
    /// </summary>
    /// <returns></returns>
    Task<long> GenerateOrderNumber();
}