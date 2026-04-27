using Domain.Entities;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

/// <inheritdoc cref="IOrderRepository"/>
public class OrderRepository : IOrderRepository
{
    private readonly ApplicationDbContext _context;

    public OrderRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    /// <inheritdoc/>
    public async Task<Order> AddAsync(Order order)
    {
        await _context.Orders.AddAsync(order);
        await _context.SaveChangesAsync();
        return order;
    }

    /// <inheritdoc/>
    public async Task<Order?> GetByIdAsync(int id)
    {
        return await _context.Orders.FindAsync(id);
    }

    /// <inheritdoc/>
    public async Task<IEnumerable<Order>> GetAllAsync()
    {
        return await _context.Orders
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
    }
    
    /// <inheritdoc/>
    public async Task<long> GenerateOrderNumber()
    {
        var seq = await _context.Database
            .SqlQueryRaw<long>("SELECT nextval('OrderSeq')")
            .FirstAsync();
            
        // Префикс меняется ежегодно
        return (DateTime.UtcNow.Year % 100 * 1000000000000L) + seq;
    }
}