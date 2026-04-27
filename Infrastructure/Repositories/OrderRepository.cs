using System.Diagnostics.CodeAnalysis;
using Domain.Entities;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

[ExcludeFromCodeCoverage]
/// <inheritdoc cref="IOrderRepository"/>
public class OrderRepository : IOrderRepository
{
    private readonly Func<ApplicationDbContext> _contextFactory;

    /// <summary>
    /// .ctor
    /// </summary>
    /// <param name="contextFactory"></param>
    public OrderRepository(IDbContextFactory<ApplicationDbContext> contextFactory)
    {
        _contextFactory = () => contextFactory.CreateDbContext();
    }

    /// <inheritdoc/>
    public async Task<Order> AddAsync(Order order, CancellationToken cancellationToken)
    {
        await using var context = _contextFactory();
        var orderNumber = await GenerateOrderNumber(context, cancellationToken);
        order.SetOrderNumber(orderNumber);
        
        await context.Orders.AddAsync(order, cancellationToken);
        await context.SaveChangesAsync(cancellationToken);
        return order;
    }

    /// <inheritdoc/>
    public async Task<Order?> GetByIdAsync(int id, CancellationToken cancellationToken)
    {
        await using var context = _contextFactory(); 
        return await context.Orders.FindAsync(id, cancellationToken);
    }

    /// <inheritdoc/>
    public async Task<IEnumerable<Order>> GetAllAsync(CancellationToken cancellationToken)
    {
        await using var context = _contextFactory(); 
        return await context.Orders
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync(cancellationToken);
    }
    
    private static async Task<long> GenerateOrderNumber(ApplicationDbContext context, CancellationToken cancellationToken)
    {
        var connection = context.Database.GetDbConnection();
        await connection.OpenAsync(cancellationToken);
        
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT nextval('\"OrderSeq\"')";
        
        var seq = (long)(await command.ExecuteScalarAsync(cancellationToken) ?? throw new InvalidOperationException());
        return (DateTime.UtcNow.Year % 100 * 1000000000000L) + seq;
    }
}