# Запуск Orders App с выводом адресов

Write-Host "🚀 Запуск Orders App..." -ForegroundColor Green
docker-compose up --build -d

Write-Host ""
Write-Host "✅ Приложение успешно запущено!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Доступные сервисы:" -ForegroundColor Cyan
Write-Host "   🌐 Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   🔧 Backend API: http://localhost:5000" -ForegroundColor White  
Write-Host "   🗄️  PostgreSQL: localhost:5432" -ForegroundColor White
Write-Host ""
Write-Host "💡 Для остановки используйте: docker-compose down" -ForegroundColor Yellow
Write-Host "📋 Для просмотра логов: docker-compose logs -f" -ForegroundColor Yellow
