#!/bin/bash

echo "🚀 Запуск Orders App..."
docker-compose up --build -d

echo ""
echo "✅ Приложение успешно запущено!"
echo ""
echo "📱 Доступные сервисы:"
echo "   🌐 Frontend: http://localhost:3000"
echo "   🔧 Backend API: http://localhost:5000"
echo "   🗄️  PostgreSQL: localhost:5432"
echo ""
echo "💡 Для остановки используйте: docker-compose down"
echo "📋 Для просмотра логов: docker-compose logs -f"
