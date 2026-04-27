using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Abstractions;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.AspNetCore.Routing;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.Extensions.Primitives;
using Moq;
using WebApp.Filters;
using WebApp.Responses;

namespace Tests.Filters;

public class ValidationFilterTests
{
    private readonly ValidationFilter _filter;
    private readonly ActionExecutingContext _context;

    public ValidationFilterTests()
    {
        _filter = new ValidationFilter();
        
        // Создаем мок контекста
        var httpContext = new DefaultHttpContext();
        var actionContext = new ActionContext(
            httpContext,
            new RouteData(),
            new ActionDescriptor(),
            new ModelStateDictionary());
        
        _context = new ActionExecutingContext(
            actionContext,
            new List<IFilterMetadata>(),
            new Dictionary<string, object?>(),
            new Mock<Controller>().Object);
    }

    [Fact]
    public void OnActionExecuting_ValidModelState_ShouldNotSetResult()
    {
        // Arrange - ModelState по умолчанию валиден

        // Act
        _filter.OnActionExecuting(_context);

        // Assert
        Assert.Null(_context.Result);
    }

    [Fact]
    public void OnActionExecuting_InvalidModelState_ShouldSetBadRequestResult()
    {
        // Arrange
        _context.ModelState.AddModelError("SenderCity", "Город отправителя обязателен");
        _context.ModelState.AddModelError("Weight", "Вес должен быть положительным");

        // Act
        _filter.OnActionExecuting(_context);

        // Assert
        Assert.NotNull(_context.Result);
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(_context.Result);
        var errorResponse = Assert.IsType<ErrorResponse>(badRequestResult.Value);
        
        Assert.Equal(400, errorResponse.StatusCode);
        Assert.Equal("ValidationError", errorResponse.Type);
        Assert.Equal("Validation failed", errorResponse.Message);
        Assert.NotNull(errorResponse.Errors);
        Assert.Equal(2, errorResponse.Errors.Length);
        Assert.Contains("Город отправителя обязателен", errorResponse.Errors);
        Assert.Contains("Вес должен быть положительным", errorResponse.Errors);
    }

    [Fact]
    public void OnActionExecuting_EmptyModelError_ShouldSetBadRequestResult()
    {
        // Arrange
        _context.ModelState.AddModelError("Test", "");

        // Act
        _filter.OnActionExecuting(_context);

        // Assert
        Assert.NotNull(_context.Result);
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(_context.Result);
        var errorResponse = Assert.IsType<ErrorResponse>(badRequestResult.Value);
        
        Assert.Equal(400, errorResponse.StatusCode);
        Assert.Equal("ValidationError", errorResponse.Type);
        Assert.NotNull(errorResponse.Errors);
        Assert.Single(errorResponse.Errors);
    }

    [Fact]
    public void OnActionExecuted_ShouldDoNothing()
    {
        // Arrange
        var context = new ActionExecutedContext(
            new ActionContext(
                new DefaultHttpContext(),
                new RouteData(),
                new ActionDescriptor(),
                new ModelStateDictionary()),
            new List<IFilterMetadata>(),
            new Mock<Controller>().Object);

        // Act & Assert - не должно быть исключений
        _filter.OnActionExecuted(context);
    }
}
