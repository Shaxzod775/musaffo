# Деплой Musaffo ChatKit на Google Cloud Run

## Предварительные требования

1. Установите [Google Cloud SDK](https://cloud.google.com/sdk/docs/install)
2. Создайте проект в Google Cloud Console
3. Включите необходимые API:
   - Cloud Run API
   - Cloud Build API
   - Container Registry API

## Быстрый деплой

### Вариант 1: Через gcloud CLI (рекомендуется)

```bash
# 1. Войдите в Google Cloud
gcloud auth login

# 2. Установите проект (замените PROJECT_ID на ваш ID проекта)
gcloud config set project PROJECT_ID

# 3. Перейдите в папку бекенда
cd D:\work\musaffo\chatkit-backend

# 4. Деплой на Cloud Run
gcloud run deploy musaffo-chatkit \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "OPENAI_API_KEY=YOUR_OPENAI_API_KEY,FRONTEND_URL=https://musaffo-landing.vercel.app"

# 5. После деплоя вы получите URL вида:
# https://musaffo-chatkit-xxxxx-uc.a.run.app
```

### Вариант 2: Через Docker + Cloud Run

```bash
# 1. Соберите Docker образ
docker build -t gcr.io/PROJECT_ID/musaffo-chatkit .

# 2. Загрузите образ в Container Registry
docker push gcr.io/PROJECT_ID/musaffo-chatkit

# 3. Деплой на Cloud Run
gcloud run deploy musaffo-chatkit \
  --image gcr.io/PROJECT_ID/musaffo-chatkit \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "OPENAI_API_KEY=YOUR_KEY,FRONTEND_URL=https://musaffo-landing.vercel.app"
```

## После деплоя

1. Скопируйте URL сервиса (например: `https://musaffo-chatkit-xxxxx-uc.a.run.app`)

2. Обновите фронтенд:
   - Откройте файл `.env` в корне проекта
   - Добавьте: `VITE_BACKEND_URL=https://musaffo-chatkit-xxxxx-uc.a.run.app`

3. Обновите Vercel Environment Variables:
   - Зайдите в Vercel Dashboard
   - Settings → Environment Variables
   - Добавьте `VITE_BACKEND_URL` с URL вашего Cloud Run сервиса
   - Redeploy фронтенд

## Проверка работы

```bash
# Проверка здоровья API
curl https://musaffo-chatkit-xxxxx-uc.a.run.app/health

# Тест чата
curl -X POST https://musaffo-chatkit-xxxxx-uc.a.run.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages": [{"role": "user", "content": "Привет!"}]}'
```

## Управление сервисом

```bash
# Просмотр логов
gcloud run services logs read musaffo-chatkit --region us-central1

# Обновление переменных окружения
gcloud run services update musaffo-chatkit \
  --region us-central1 \
  --set-env-vars "NEW_VAR=value"

# Удаление сервиса
gcloud run services delete musaffo-chatkit --region us-central1
```

## Стоимость

Cloud Run тарифицируется по использованию:
- Первые 2 миллиона запросов в месяц - **бесплатно**
- 180,000 vCPU-секунд в месяц - **бесплатно**
- 360,000 GiB-секунд памяти в месяц - **бесплатно**

Для небольшого трафика хакатона сервис будет **полностью бесплатным**.
