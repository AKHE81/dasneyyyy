# 🎬 Disney TV — Project Summary

## Что создано

Полноценная **fullstack TV-платформа** с автоматическим планировщиком и системой администрирования.

## Ключевые возможности

✅ **Один администратор** — управляет всем контентом  
✅ **Неограниченное число зрителей** — смотрят TV без авторизации  
✅ **Автоматическое определение источников** — YouTube, RuTube, Vimeo, Dailymotion, VK, Twitch, HLS, mp4, mp3  
✅ **TV-планировщик** — контент переключается автоматически по расписанию  
✅ **Система рекламы** — pre-roll, mid-roll, overlay  
✅ **JWT аутентификация** — безопасный доступ для админа  
✅ **Вотермарка Disney Channel** — на всех видео  
✅ **Мгновенная синхронизация** — изменения админа видны всем зрителям  
✅ **Готово к деплою на Render** — полная конфигурация включена  

## Технологии

**Frontend:**
- HTML5
- Vanilla JavaScript (ES6+)
- Tailwind CSS
- HLS.js для стриминга

**Backend:**
- Node.js + Express.js
- SQLite (с WAL mode)
- JWT токены (jsonwebtoken)
- Bcrypt для паролей
- node-cron для планировщика

**Deployment:**
- Render (Web Service + Disk Storage)
- Конфигурация через `render.yaml`

## Структура проекта

```
disney-tv/
├── public/                  # Frontend
│   ├── index.html          # TV + Admin UI
│   ├── styles.css          # Glassmorphism дизайн
│   ├── disney-logo.png     # Вотермарка (добавьте вручную!)
│   └── js/
│       ├── auth.js         # Аутентификация
│       ├── api.js          # REST API клиент
│       ├── player.js       # Универсальный плеер
│       ├── admin.js        # Админ-панель
│       ├── ads.js          # Реклама
│       └── app.js          # Точка входа
├── routes/                  # API маршруты
│   ├── auth.js             # Login, verify, change password
│   ├── media.js            # CRUD видео
│   ├── schedules.js        # CRUD расписания
│   ├── ads.js              # CRUD рекламы
│   ├── stream.js           # Текущий/upcoming эфир
│   └── settings.js         # Настройки
├── middleware/
│   └── auth.js             # JWT middleware
├── services/
│   └── scheduler.js        # Cron планировщик
├── utils/
│   └── sourceDetector.js   # Определение типа источника
├── server.js               # Express сервер
├── package.json
└── render.yaml             # Deploy конфиг
```

## Быстрый старт

### 1. Установка

```bash
npm install
```

### 2. Запуск

```bash
npm start
```

Откройте: `http://localhost:3000`

### 3. Первый вход (админ)

**Логин:** `admin`  
**Пароль:** `admin123`

⚠️ **Сразу смените пароль!**

### 4. Добавьте Disney логотип

Скопируйте ваше изображение Disney Channel как:
```
public/disney-logo.png
```

## База данных (SQLite)

### Таблицы

- `media` — видео контент
- `schedules` — расписание эфира
- `ads` — реклама
- `admins` — администратор (один)
- `settings` — настройки канала

### Бэкап

```bash
# Копировать базу
cp disney-tv.db disney-tv-backup.db

# Экспорт в SQL
sqlite3 disney-tv.db .dump > backup.sql
```

## API Overview

### Публичные (для зрителей)

```http
GET /api/stream/current          # Текущий контент
GET /api/stream/upcoming         # Предстоящий контент
GET /api/media                   # Список видео
GET /api/schedules               # Расписание
GET /api/ads                     # Активная реклама
```

### Защищённые (для админа)

```http
POST   /api/auth/login           # Вход
GET    /api/auth/verify          # Проверка токена
POST   /api/auth/change-password # Смена пароля

POST   /api/media                # Добавить видео
DELETE /api/media/:id            # Удалить видео

POST   /api/schedules            # Создать расписание
DELETE /api/schedules/:id        # Удалить расписание

POST   /api/ads                  # Добавить рекламу
DELETE /api/ads/:id              # Удалить рекламу
```

## Поддерживаемые источники

### Embed платформы
- YouTube (+ Shorts)
- RuTube
- Vimeo
- Dailymotion
- VK Video
- Twitch

### Прямые ссылки
- **Видео:** mp4, webm, mov
- **Аудио:** mp3, wav, aac
- **Стриминг:** m3u8, HLS

### Примеры URL

```
https://www.youtube.com/watch?v=VIDEO_ID
https://youtu.be/VIDEO_ID
https://rutube.ru/video/VIDEO_ID/
https://vimeo.com/VIDEO_ID
https://example.com/video.mp4
https://stream.example.com/playlist.m3u8
```

## Планировщик

### Как работает

1. Cron запускается каждую минуту
2. Проверяет текущее время и день недели
3. Находит подходящий контент по расписанию
4. Обновляет текущий эфир
5. Зрители видят обновление автоматически (при refresh или каждую минуту)

### Пример расписания

**Утреннее шоу (08:00-09:00, каждый день):**
```json
{
  "media_id": 1,
  "start_time": "08:00",
  "end_time": "09:00",
  "day_of_week": null,
  "priority": 5
}
```

**Вечерний фильм (20:00, только пятница):**
```json
{
  "media_id": 2,
  "start_time": "20:00",
  "end_time": "22:00",
  "day_of_week": "friday",
  "priority": 10
}
```

## Реклама

### Типы

- `video` — видео (mp4, webm)
- `image` — баннер (jpg, png)
- `gif` — анимированный баннер
- `audio` — аудио реклама

### Размещение

- `pre-roll` — перед видео
- `mid-roll` — в середине
- `overlay` — поверх видео

### Пример

```javascript
{
  "title": "Промо ролик",
  "url": "https://example.com/ad.mp4",
  "type": "video",
  "placement": "pre-roll",
  "duration": 10
}
```

## Деплой на Render

### Шаг 1: Подготовка

1. Загрузите проект на GitHub
2. Добавьте `disney-logo.png` в `public/`
3. Убедитесь что `.gitignore` включает `*.db`

### Шаг 2: Создание сервиса

1. Зайдите на [render.com](https://render.com)
2. New → Web Service
3. Подключите GitHub репозиторий
4. Render автоматически определит `render.yaml`

### Шаг 3: Добавить Disk

⚠️ **ВАЖНО!** Иначе база данных не сохранится.

1. В настройках сервиса → Disks
2. Add Disk:
   - **Name:** `disney-tv-data`
   - **Mount Path:** `/opt/render/project/src`
   - **Size:** 1 GB
3. Сохраните

### Шаг 4: Environment Variables (опционально)

Добавьте для безопасности:

```
JWT_SECRET = ваш-случайный-секрет-32-символа
```

Генерация:
```bash
openssl rand -base64 32
```

### Шаг 5: Deploy

Нажмите **"Create Web Service"** — всё!

Render автоматически:
- Установит зависимости (`npm install`)
- Запустит сервер (`npm start`)
- Выделит URL: `https://disney-tv-XXXX.onrender.com`

## Пользовательские сценарии

### Сценарий 1: Домашний кинотеатр

1. Админ настраивает расписание на неделю
2. Добавляет любимые фильмы и сериалы
3. Создаёт "прайм-тайм" на вечер
4. Семья смотрит TV с любых устройств

### Сценарий 2: Корпоративное ТВ

1. HR-менеджер (админ) настраивает контент
2. Добавляет корпоративные видео
3. Вставляет объявления как рекламу
4. Сотрудники смотрят в офисе на больших экранах

### Сценарий 3: Стриминговый канал

1. Создатель контента управляет каналом
2. Загружает эпизоды шоу
3. Настраивает регулярное расписание
4. Зрители смотрят как обычный TV-канал

### Сценарий 4: Образовательная платформа

1. Преподаватель добавляет лекции
2. Создаёт расписание занятий
3. Студенты подключаются в назначенное время
4. Автоматическая ротация материалов

## Полезные команды

### Разработка

```bash
# Установка
npm install

# Запуск
npm start

# Очистка node_modules
rm -rf node_modules && npm install
```

### База данных

```bash
# Открыть SQLite
sqlite3 disney-tv.db

# Посмотреть таблицы
.tables

# Посмотреть медиа
SELECT * FROM media;

# Посмотреть расписание
SELECT * FROM schedules;

# Выйти
.exit
```

### Деплой

```bash
# Через Git
git add .
git commit -m "Update"
git push origin main
# Render автоматически задеплоит

# Локально проверить переменные
PORT=8080 npm start
```

## Troubleshooting

### Видео не воспроизводится

**Причины:**
- Неверный URL
- Видео удалено на платформе
- Проблемы с CORS
- Блокировка embed

**Решение:**
- Проверьте URL в браузере
- Используйте прямые ссылки (mp4)
- Проверьте консоль браузера (F12)

### Расписание не работает

**Проверьте:**
- Правильность времени (формат HH:MM)
- Активность расписания (active = 1)
- Логи сервера в консоли
- Планировщик запущен (должно быть сообщение при старте)

### База данных не сохраняется на Render

**Решение:**
- Добавьте Disk Storage в настройках
- Убедитесь что путь правильный: `/opt/render/project/src`

### Не могу войти в админку

**Проверьте:**
- Логин: `admin`
- Пароль: `admin123` (по умолчанию)
- Если забыли пароль — см. `AUTH_GUIDE.md`

## Документация

- **README.md** — основная документация
- **QUICKSTART.md** — быстрый старт за 5 минут
- **AUTH_GUIDE.md** — всё про аутентификацию
- **DEPLOYMENT.md** — деплой на Render
- **EXAMPLES.md** — примеры использования API
- **WATERMARK.md** — настройка вотермарки

## Лицензия

MIT

## Автор

Создано для управления личным TV-каналом с возможностью масштабирования.

---

**Готово к работе!** 🎉

Запустите `npm start` и откройте `http://localhost:3000`
