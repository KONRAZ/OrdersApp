# Orders App

Приложение для управления заказами с Docker-контейнеризацией.

## 🚀 Быстрый запуск

### Способ 1: Использование скриптов (рекомендуется)

**Для Windows:**
```cmd
cd e:\path\to\OrdersApp
start.bat
```
*Или просто дважды кликните по файлу `start.bat` в проводнике*

**Для Linux/Mac:**
```bash
cd /path/to/OrdersApp
./start.sh
```

### Способ 2: Ручной запуск

```bash
cd e:\path\to\OrdersApp
docker-compose up --build -d
```

## 📱 Доступные сервисы

После запуска приложения будут доступны следующие сервисы:

- **🌐 Frontend**: http://localhost:3000
- **🔧 Backend API**: http://localhost:5000
- **🗄️ PostgreSQL**: localhost:5432

## 📋 Пример вывода при запуске

При использовании start.bat вы увидите следующий вывод:

```
Starting Orders App...
[+] Building 37.4s (37/37) FINISHED
...
[+] Running 4/4

========================================
Orders App is running!
========================================

Frontend: http://localhost:3000
Backend:  http://localhost:5000

To stop: docker-compose down
To view logs: docker-compose logs -f

Press any key to continue . . .
```

## 🛠️ Управление приложением

### Остановка всех сервисов:
```bash
docker-compose down
```

### Просмотр логов:
```bash
docker-compose logs -f
```

### Просмотр логов конкретного сервиса:
```bash
docker-compose logs -f orders-frontend
docker-compose logs -f orders-api
docker-compose logs -f orders-postgres
```

### Перезапуск приложения:
```bash
docker-compose down
docker-compose up --build -d
```

## 📝 Функциональность

### Основные возможности:
- ✅ Создание заказов с валидацией данных
- ✅ Просмотр списка всех заказов
- ✅ Просмотр детальной информации о заказе
- ✅ Форматированные номера заказов (ORD-00000000000001)
- ✅ Валидация даты (нельзя выбирать прошлые даты)
- ✅ Docker-контейнеризация всех сервисов

### Поля заказа:
- **Город отправителя** (обязательно, max 100 символов)
- **Адрес отправителя** (обязательно, max 500 символов)
- **Город получателя** (обязательно, max 100 символов)
- **Адрес получателя** (обязательно, max 500 символов)
- **Вес груза** (обязательно, 0.01 - 1000000 кг)
- **Дата забора груза** (обязательно, не раньше сегодняшнего дня)

## 🏗️ Архитектура

### Структура проекта:
```
OrdersApp/
├── OrdersFrontend/          # React приложение
│   ├── src/
│   │   ├── components/      # Компоненты React
│   │   ├── contracts/      # DTO контракты
│   │   ├── services/       # API сервисы
│   │   └── utils/          # Утилиты
│   ├── Dockerfile
│   └── nginx.conf
├── OrdersBackend/           # .NET Core API
│   ├── Application/        # Логика приложения
│   ├── Domain/            # Доменная модель
│   ├── Infrastructure/     # Инфраструктура
│   └── WebApp/            # Web API
├── docker-compose.yml      # Docker конфигурация
├── start.bat              # Скрипт запуска (Windows)
├── start.sh               # Скрипт запуска (Linux/Mac)
├── start.ps1              # PowerShell скрипт (альтернативный)
└── README.md              # Этот файл
```

### Технологический стек:
- **Frontend**: React 18, Vite, CSS Modules, Axios
- **Backend**: .NET 10, Entity Framework Core, PostgreSQL
- **Infrastructure**: Docker, Docker Compose, Nginx
