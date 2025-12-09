# Musaffo - Clean Air Fintech SuperApp

![Musaffo](https://img.shields.io/badge/AI500-Hackathon-green)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)

Единое SuperApp для борьбы с загрязнением воздуха в Узбекистане, объединяющее мониторинг PM2.5, маркетплейс эко-товаров и краудфандинг экологических инициатив.

## 🌟 Основные возможности

- 🌍 **Мониторинг воздуха** - Real-time данные о качестве воздуха (AQI, PM2.5)
- 🤖 **AI-ассистент** - Умный чат-бот с OpenAI GPT-4
- 🛒 **Маркетплейс** - Покупка масок, респираторов, очистителей
- 💰 **Эко-фонд** - Прозрачный краудфандинг через Agrobank
- 🌱 **Cashback for Nature** - Процент с покупок идет в экологические проекты
- 🌐 **Мультиязычность** - Русский, Узбекский, Английский

## 🚀 Быстрый старт

### Фронтенд

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для продакшна
npm run build
```

### Бекенд (ChatKit API)

```bash
cd chatkit-backend

# Создание виртуального окружения
python -m venv venv
source venv/bin/activate  # На Windows: venv\Scripts\activate

# Установка зависимостей
pip install -r requirements.txt

# Настройка переменных окружения
cp .env.example .env
# Добавьте ваш OPENAI_API_KEY в .env

# Запуск сервера
python main.py
```

## 📦 Структура проекта

```
musaffo/
├── components/          # React компоненты
│   ├── Header.tsx      # Навигация с переключателем языков
│   ├── Hero.tsx        # Главный экран
│   ├── ProblemSolution.tsx
│   ├── Team.tsx        # Команда проекта
│   ├── AIChat.tsx      # AI чат-бот
│   └── ...
├── contexts/           # React Context
│   └── LanguageContext.tsx
├── locales/            # Переводы
│   ├── ru.json
│   ├── uz.json
│   └── en.json
├── chatkit-backend/    # FastAPI бекенд
│   ├── main.py
│   ├── requirements.txt
│   └── Dockerfile
└── media/              # Фотографии команды
```

## 🌐 Деплой на Vercel

### Автоматический деплой (рекомендуется)

1. Установите [Vercel CLI](https://vercel.com/download):
```bash
npm i -g vercel
```

2. Войдите в Vercel:
```bash
vercel login
```

3. Деплой проекта:
```bash
vercel
```

4. Для продакшн деплоя:
```bash
vercel --prod
```

### Через GitHub

1. Запушьте проект в GitHub репозиторий
2. Зайдите на [vercel.com](https://vercel.com)
3. Нажмите "New Project"
4. Импортируйте ваш репозиторий
5. Настройте environment variables:
   - `VITE_BACKEND_URL` - URL вашего FastAPI бекенда
6. Нажмите "Deploy"

## 🔧 Переменные окружения

### Фронтенд (.env)
```
VITE_BACKEND_URL=https://your-backend-url.com
```

### Бекенд (.env)
```
OPENAI_API_KEY=your_openai_api_key
FRONTEND_URL=https://your-frontend-url.vercel.app
```

## 👥 Команда Musaffo

1. **Павел Панферов** - FullStack Developer (TeamLead)
2. **Сергей Кажаралиев** - Business Analyst
3. **Шахзод Усманов** - Backend Developer
4. **Артем Панферов** - Product Manager
5. **Анастасия Маркова** - UX/UI Designer, Front-End

## 🛠 Технологии

**Frontend:**
- React 19.2
- TypeScript
- Tailwind CSS
- Vite
- WebSocket

**Backend:**
- FastAPI
- OpenAI GPT-4
- Python 3.11
- WebSocket

**Интеграции:**
- IQAir API (мониторинг воздуха)
- Agrobank (платежи)
- OpenAI (AI-ассистент)

## 📝 Лицензия

© 2025 Команда Musaffo. "Вклад в каждый вдох."

Разработано для **AI500 Hackathon**
