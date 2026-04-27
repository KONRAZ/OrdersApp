@echo off
echo Starting Orders App...
docker-compose up --build -d

echo.
echo ========================================
echo Orders App is running!
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo.
echo To stop: docker-compose down
echo To view logs: docker-compose logs -f
echo.
pause
