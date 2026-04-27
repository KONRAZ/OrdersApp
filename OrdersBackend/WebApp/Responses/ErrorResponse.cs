namespace WebApp.Responses;

/// <summary>
/// Ответ ошибки
/// </summary>
public class ErrorResponse
{
    /// <summary>
    /// Статус
    /// </summary>
    public int StatusCode { get; set; }
    
    /// <summary>
    /// Тип ошибки
    /// </summary>
    public string Type { get; set; } = string.Empty;
    
    /// <summary>
    /// Сообщение ошибки
    /// </summary>
    public string Message { get; set; } = string.Empty;
    
    /// <summary>
    /// Список ошибок
    /// </summary>
    public string[]? Errors { get; set; }
}
