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
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    Task<Order> AddAsync(Order order, CancellationToken cancellationToken);

    /// <summary>
    /// Получить заказ по id
    /// </summary>
    /// <param name="id"></param>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    Task<Order?> GetByIdAsync(int id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все заказы
    /// TODO таскать заказытолько за ограниченный интервал или с пагинацией, иначе риск OOM
    /// </summary>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    Task<IEnumerable<Order>> GetAllAsync(CancellationToken cancellationToken);
}