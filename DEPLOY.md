# 🚀 Инструкция по деплою Musaffo на Vercel

## ✅ Проблемы исправлены

Все ошибки устранены:
- ✅ Исправлена ошибка `require is not defined` - заменен на ES6 импорты
- ✅ Добавлена поддержка JSON модулей в tsconfig.json
- ✅ Удалена несуществующая ссылка на index.css
- ✅ Сборка проекта проходит успешно

## 📦 Быстрый деплой на Vercel

### Способ 1: Через Vercel CLI (самый быстрый)

```bash
# 1. Установите Vercel CLI (если еще не установлен)
npm install -g vercel

# 2. Войдите в аккаунт Vercel
vercel login

# 3. Перейдите в папку проекта
cd D:\work\musaffo

# 4. Запустите деплой
vercel

# 5. Следуйте инструкциям в терминале:
#    - Confirm project settings? Yes
#    - Which scope? (выберите ваш аккаунт)
#    - Link to existing project? No
#    - What's your project name? musaffo (или другое имя)
#    - In which directory is your code located? ./
#    - Want to override settings? No

# 6. Для продакшн деплоя:
vercel --prod
```

### Способ 2: Через GitHub + Vercel Dashboard

#### Шаг 1: Инициализация Git репозитория

```bash
cd D:\work\musaffo

# Инициализация Git (если еще не сделано)
git init

# Добавление всех файлов
git add .

# Создание коммита
git commit -m "Initial commit: Musaffo AI500 Hackathon project"
```

#### Шаг 2: Создание репозитория на GitHub

1. Зайдите на [github.com](https://github.com)
2. Нажмите "+" → "New repository"
3. Название: `musaffo` (или любое другое)
4. Выберите Public или Private
5. **НЕ** ставьте галочки на "Add README" или ".gitignore"
6. Нажмите "Create repository"

#### Шаг 3: Пуш кода в GitHub

```bash
# Добавьте remote (замените YOUR_USERNAME на ваш логин GitHub)
git remote add origin https://github.com/YOUR_USERNAME/musaffo.git

# Пуш кода
git branch -M main
git push -u origin main
```

#### Шаг 4: Деплой на Vercel

1. Зайдите на [vercel.com](https://vercel.com)
2. Войдите через GitHub
3. Нажмите "New Project"
4. Найдите ваш репозиторий `musaffo` и нажмите "Import"
5. **Framework Preset**: Vite
6. **Root Directory**: ./
7. **Build Command**: `npm run build`
8. **Output Directory**: `dist`
9. **Environment Variables** (опционально, если будете подключать бекенд):
   - Имя: `VITE_BACKEND_URL`
   - Значение: `https://your-backend-url.com`
10. Нажмите "Deploy"

## 🎉 Готово!

Через 1-2 минуты ваш сайт будет доступен по адресу:
- Preview: `https://musaffo-xyz.vercel.app`
- Production: `https://musaffo.vercel.app` (или ваш кастомный домен)

## 🔧 Настройка бекенда (опционально)

Если хотите подключить ChatKit бекенд:

### Деплой бекенда на Railway.app

```bash
cd chatkit-backend

# Создайте .env файл с вашим OpenAI ключом
echo "OPENAI_API_KEY=your_key_here" > .env
echo "FRONTEND_URL=https://musaffo.vercel.app" >> .env

# Деплой на Railway
railway login
railway init
railway up
```

### Обновление фронтенда с URL бекенда

1. Зайдите в Vercel Dashboard → Settings → Environment Variables
2. Добавьте `VITE_BACKEND_URL` с URL вашего бекенда на Railway
3. Redeploy проект

## 📱 Проверка деплоя

После деплоя проверьте:
- ✅ Главная страница загружается
- ✅ Навигация работает плавно
- ✅ Переключатель языков функционирует
- ✅ Все изображения команды отображаются
- ✅ AI чат открывается (подключится к бекенду если настроен)

## 🐛 Устранение проблем

### Проблема: 404 при переходе по прямым ссылкам

**Решение**: Уже настроено в `vercel.json` - все запросы перенаправляются на index.html

### Проблема: Переменные окружения не работают

**Решение**: В Vercel переменные должны начинаться с `VITE_`. После изменения переменных нужен redeploy.

### Проблема: Изображения не загружаются

**Решение**: Убедитесь что папка `media/` закоммичена в Git и загружена на GitHub.

## 🎯 Следующие шаги

1. **Кастомный домен** - В Vercel Dashboard → Settings → Domains
2. **Analytics** - Включите в Settings → Analytics
3. **Бекенд** - Задеплойте ChatKit API на Railway/Render
4. **Переводы** - Обновите остальные компоненты для использования мультиязычности

---

💚 Готово к хакатону AI500!
