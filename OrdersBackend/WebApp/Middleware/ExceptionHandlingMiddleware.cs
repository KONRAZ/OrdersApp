using System.Net;
using System.Text.Json;
using WebApp.Responses;

namespace WebApp.Middleware;

/// <summary>
/// Мидлварь для перехвата исключений
/// </summary>
public class ExceptionHandlingMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionHandlingMiddleware> _logger;

    public ExceptionHandlingMiddleware(RequestDelegate next, ILogger<ExceptionHandlingMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "An unhandled exception occurred");
            await HandleExceptionAsync(context, ex);
        }
    }

    private static async Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        // Перехватываем только бизнес-исключения
        // 500 ошибки оставляем
        context.Response.ContentType = "application/json";
        
        var isBusinessException = exception is ArgumentNullException or ArgumentException or InvalidOperationException;
        
        if (isBusinessException)
        {
            var errorResponse = exception switch
            {
                ArgumentNullException => new ErrorResponse
                {
                    StatusCode = (int)HttpStatusCode.BadRequest,
                    Type = "ValidationError",
                    Message = "Required parameter is missing",
                    Errors = new[] { exception.Message }
                },
                ArgumentException => new ErrorResponse
                {
                    StatusCode = (int)HttpStatusCode.BadRequest,
                    Type = "ValidationError",
                    Message = "Invalid input provided",
                    Errors = new[] { exception.Message }
                },
                InvalidOperationException => new ErrorResponse
                {
                    StatusCode = (int)HttpStatusCode.BadRequest,
                    Type = "ValidationError",
                    Message = "Invalid operation",
                    Errors = new[] { exception.Message }
                },
                _ => throw new InvalidOperationException("Unexpected business exception type")
            };

            context.Response.StatusCode = errorResponse.StatusCode;
            
            var jsonResponse = JsonSerializer.Serialize(errorResponse, new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            });

            await context.Response.WriteAsync(jsonResponse);
        }
        else
        {
            throw exception;
        }
    }
}
