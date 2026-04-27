using Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }

    public DbSet<Order> Orders { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Order>(entity =>
        {
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.OrderNumber)
                .IsRequired();
            
            entity.Property(e => e.SenderCity)
                .IsRequired()
                .HasMaxLength(100);
            
            entity.Property(e => e.SenderAddress)
                .IsRequired()
                .HasMaxLength(500);
            
            entity.Property(e => e.RecipientCity)
                .IsRequired()
                .HasMaxLength(100);
            
            entity.Property(e => e.RecipientAddress)
                .IsRequired()
                .HasMaxLength(500);
            
            entity.Property(e => e.Weight)
                .IsRequired()
                .HasPrecision(10, 2);
            
            entity.Property(e => e.PickupDate)
                .IsRequired();
            
            entity.Property(e => e.CreatedAt)
                .IsRequired();
            
            entity.HasIndex(e => e.OrderNumber)
                .IsUnique();
        });
    }
}