using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using WebApp.Responses;

namespace WebApp.Filters;

/// <summary>
/// Фильтр для отлова ошибок валидации
/// </summary>
public class ValidationFilter : IActionFilter
{
    public void OnActionExecuting(ActionExecutingContext context)
    {
        if (context.ModelState.IsValid) return;
        var errors = context.ModelState.Values
            .SelectMany(v => v.Errors)
            .Select(e => e.ErrorMessage)
            .ToArray();

        var errorResponse = new ErrorResponse
        {
            StatusCode = 400,
            Type = "ValidationError",
            Message = "Validation failed",
            Errors = errors
        };

        context.Result = new BadRequestObjectResult(errorResponse);
    }

    public void OnActionExecuted(ActionExecutedContext context) { }
}
