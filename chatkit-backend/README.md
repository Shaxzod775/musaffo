# Musaffo ChatKit Backend

FastAPI backend для AI чат-ассистента проекта Musaffo.

## Возможности

- 🤖 Интеграция с OpenAI GPT-4
- 🔄 WebSocket для real-time стриминга
- 🌐 REST API endpoints
- 💬 Контекстная история разговора
- 🎯 Специализированный промпт для эко-консультаций

## Установка

1. Установите зависимости:
```bash
pip install -r requirements.txt
```

2. Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

3. Добавьте ваш OpenAI API ключ в `.env`:
```
OPENAI_API_KEY=your_actual_api_key_here
```

## Запуск

### Режим разработки
```bash
python main.py
```

### Режим продакшн
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

## API Endpoints

### REST API

**POST /api/chat**
```json
{
  "messages": [
    {"role": "user", "content": "Что такое Musaffo?"}
  ],
  "model": "gpt-4-turbo-preview"
}
```

### WebSocket

**WS /ws/chat**

Подключитесь к WebSocket и отправляйте сообщения в формате:
```json
{
  "message": "Ваше сообщение"
}
```

Получайте стриминговые ответы в реальном времени.

## Использование с фронтендом

Фронтенд должен подключаться к:
- REST API: `http://localhost:8000/api/chat`
- WebSocket: `ws://localhost:8000/ws/chat`

## Деплой

Для деплоя на сервер рекомендуется использовать:
- Docker
- Gunicorn + Uvicorn workers
- Nginx как reverse proxy
