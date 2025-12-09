"""Musaffo Backend - Simple FastAPI server with Gemini integration."""

import os
from typing import Optional, List
from datetime import datetime
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import httpx

load_dotenv()

app = FastAPI(title="Musaffo API")

# CORS настройки
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:5173",
        "https://musaffo-landing.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Проверка Gemini API ключа
gemini_api_key = os.getenv("GEMINI_API_KEY", "")
if not gemini_api_key:
    raise ValueError("GEMINI_API_KEY environment variable is required")

# Настройка Gemini
genai.configure(api_key=gemini_api_key)
model = genai.GenerativeModel('gemini-2.0-flash-exp')

# IQAir API ключ
iqa_api_key = os.getenv("IQA_API_KEY", "9dab5d99-05fc-4359-bdaf-498590da28b4")

# Города для мониторинга
CITIES = [
    {"city": "Tashkent", "country": "Uzbekistan", "name_ru": "Ташкент, Узбекистан"},
    {"city": "Lahore", "country": "Pakistan", "name_ru": "Лахор, Пакистан"},
    {"city": "Dhaka", "country": "Bangladesh", "name_ru": "Дакка, Бангладеш"},
    {"city": "Delhi", "country": "India", "name_ru": "Дели, Индия"},
    {"city": "Bishkek", "country": "Kyrgyzstan", "name_ru": "Бишкек, Кыргызстан"},
]

# Кеш для данных AQI
AQI_CACHE = {
    "data": None,
    "timestamp": None
}

# Начальные fallback данные (на случай если API никогда не ответит)
INITIAL_FALLBACK = {
    "Tashkent": 247,
    "Lahore": 195,
    "Dhaka": 167,
    "Delhi": 165,
    "Bishkek": 162
}


class ChatMessage(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str


class CityAQI(BaseModel):
    rank: int
    city: str
    country: str
    name_ru: str
    aqi: int
    flag: str


@app.get("/")
async def root():
    """Корневой endpoint."""
    return {"message": "Musaffo API", "status": "running", "version": "3.0"}


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "gemini_key_set": bool(gemini_api_key),
    }


@app.post("/api/chat", response_model=ChatResponse)
async def chat(message: ChatMessage):
    """Chat endpoint для общения с Gemini."""
    try:
        # Системный промпт для эко-ассистента
        system_prompt = """Ты - эко-ассистент Musaffo, помогающий людям с вопросами об экологии,
        загрязнении воздуха и защите окружающей среды в Ташкенте и Узбекистане.
        Отвечай кратко, информативно и полезно. Если вопрос не связан с экологией,
        вежливо направь разговор в эту тему."""

        full_prompt = f"{system_prompt}\n\nВопрос пользователя: {message.message}"

        response = model.generate_content(full_prompt)

        return ChatResponse(response=response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


@app.get("/api/air-quality", response_model=List[CityAQI])
async def get_air_quality():
    """Получить данные о качестве воздуха для топ городов."""
    global AQI_CACHE

    try:
        # Определение флагов
        flags = {
            "Uzbekistan": "🇺🇿",
            "Pakistan": "🇵🇰",
            "Bangladesh": "🇧🇩",
            "India": "🇮🇳",
            "Kyrgyzstan": "🇰🇬"
        }

        city_data = []
        api_success = False

        # Пробуем получить данные от API
        async with httpx.AsyncClient() as client:
            for city_info in CITIES:
                aqi = None

                try:
                    url = f"https://api.airvisual.com/v2/city?city={city_info['city']}&country={city_info['country']}&key={iqa_api_key}"
                    response = await client.get(url, timeout=10.0)

                    if response.status_code == 200:
                        data = response.json()
                        api_aqi = data.get("data", {}).get("current", {}).get("pollution", {}).get("aqius", 0)

                        if api_aqi > 0:
                            aqi = api_aqi
                            api_success = True
                except Exception as e:
                    print(f"Error fetching data for {city_info['city']}: {e}")

                # Если не получили данные от API, используем кеш или fallback
                if aqi is None:
                    if AQI_CACHE["data"]:
                        # Ищем данные в кеше
                        cached_city = next(
                            (c for c in AQI_CACHE["data"] if c["city"] == city_info["city"]),
                            None
                        )
                        if cached_city:
                            aqi = cached_city["aqi"]

                    # Если кеш пуст, используем начальные fallback данные
                    if aqi is None:
                        aqi = INITIAL_FALLBACK.get(city_info['city'], 100)

                city_data.append({
                    "city": city_info["city"],
                    "country": city_info["country"],
                    "name_ru": city_info["name_ru"],
                    "aqi": aqi,
                    "flag": flags.get(city_info["country"], "")
                })

        # Если API успешно вернул хотя бы одно значение, обновляем кеш
        if api_success:
            AQI_CACHE["data"] = city_data.copy()
            AQI_CACHE["timestamp"] = datetime.now().isoformat()
            print(f"AQI cache updated at {AQI_CACHE['timestamp']}")

        # Сортируем по AQI (от худшего к лучшему)
        city_data.sort(key=lambda x: x["aqi"], reverse=True)

        # Добавляем ранги
        result = []
        for idx, city in enumerate(city_data, 1):
            result.append(CityAQI(
                rank=idx,
                city=city["city"],
                country=city["country"],
                name_ru=city["name_ru"],
                aqi=city["aqi"],
                flag=city["flag"]
            ))

        return result

    except Exception as e:
        # В случае критической ошибки возвращаем кешированные данные
        if AQI_CACHE["data"]:
            print(f"Returning cached data from {AQI_CACHE['timestamp']}")
            AQI_CACHE["data"].sort(key=lambda x: x["aqi"], reverse=True)
            result = []
            for idx, city in enumerate(AQI_CACHE["data"], 1):
                result.append(CityAQI(
                    rank=idx,
                    city=city["city"],
                    country=city["country"],
                    name_ru=city["name_ru"],
                    aqi=city["aqi"],
                    flag=city["flag"]
                ))
            return result

        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8080)))
