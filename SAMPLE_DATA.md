# 🎬 Примеры данных для быстрого тестирования

## Медиа (Видео контент)

### YouTube

```json
{
  "title": "Rick Astley - Never Gonna Give You Up",
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "duration": 213,
  "thumbnail": "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
}
```

```json
{
  "title": "Big Buck Bunny",
  "url": "https://www.youtube.com/watch?v=YE7VzlLtp-4",
  "duration": 596,
  "thumbnail": "https://img.youtube.com/vi/YE7VzlLtp-4/maxresdefault.jpg"
}
```

### Прямые ссылки (mp4)

```json
{
  "title": "Big Buck Bunny (Direct MP4)",
  "url": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "duration": 596,
  "thumbnail": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg"
}
```

```json
{
  "title": "Elephant's Dream",
  "url": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "duration": 653,
  "thumbnail": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg"
}
```

```json
{
  "title": "Sintel Short Film",
  "url": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  "duration": 888,
  "thumbnail": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg"
}
```

### Vimeo

```json
{
  "title": "The New Vimeo Player",
  "url": "https://vimeo.com/76979871",
  "duration": 176,
  "thumbnail": "https://i.vimeocdn.com/video/452001751_640.jpg"
}
```

## Расписание

### Утренний блок (08:00-12:00)

```json
{
  "media_id": 1,
  "start_time": "08:00",
  "end_time": "08:30",
  "day_of_week": null,
  "repeat_mode": "daily",
  "priority": 5
}
```

```json
{
  "media_id": 2,
  "start_time": "08:30",
  "end_time": "09:00",
  "day_of_week": null,
  "repeat_mode": "daily",
  "priority": 5
}
```

### Дневной блок (12:00-18:00)

```json
{
  "media_id": 3,
  "start_time": "12:00",
  "end_time": "13:00",
  "day_of_week": null,
  "repeat_mode": "daily",
  "priority": 3
}
```

### Вечерний прайм-тайм (20:00-23:00)

```json
{
  "media_id": 4,
  "start_time": "20:00",
  "end_time": "21:00",
  "day_of_week": null,
  "repeat_mode": "daily",
  "priority": 10
}
```

### Выходные специальные (только суббота)

```json
{
  "media_id": 5,
  "start_time": "10:00",
  "end_time": "12:00",
  "day_of_week": "saturday",
  "repeat_mode": "weekly",
  "priority": 8
}
```

## Реклама

### Видео реклама (pre-roll)

```json
{
  "title": "Sample Ad",
  "url": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "type": "video",
  "placement": "pre-roll",
  "duration": 15
}
```

### Баннер реклама (overlay)

```json
{
  "title": "Banner Ad",
  "url": "https://via.placeholder.com/728x90/0060af/ffffff?text=Disney+TV+Ad",
  "type": "image",
  "placement": "overlay",
  "duration": 10
}
```

### GIF реклама

```json
{
  "title": "Animated Banner",
  "url": "https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif",
  "type": "gif",
  "placement": "overlay",
  "duration": 8
}
```

## Быстрое заполнение через API

### Скрипт для быстрого добавления

Создайте файл `seed.js`:

```javascript
const API_BASE = 'http://localhost:3000/api';
const TOKEN = 'YOUR_JWT_TOKEN_HERE'; // Получите после входа

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${TOKEN}`
};

async function seedData() {
  // Добавить медиа
  const media = [
    {
      title: "Big Buck Bunny",
      url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      duration: 596,
      thumbnail: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg"
    },
    {
      title: "Elephant's Dream",
      url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      duration: 653,
      thumbnail: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg"
    },
    {
      title: "Sintel",
      url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      duration: 888,
      thumbnail: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg"
    }
  ];

  console.log('Adding media...');
  const mediaIds = [];
  for (const item of media) {
    const res = await fetch(`${API_BASE}/media`, {
      method: 'POST',
      headers,
      body: JSON.stringify(item)
    });
    const data = await res.json();
    mediaIds.push(data.id);
    console.log(`Added: ${data.title} (ID: ${data.id})`);
  }

  // Добавить расписание
  console.log('\nAdding schedules...');
  const schedules = [
    { media_id: mediaIds[0], start_time: "08:00", end_time: "09:00" },
    { media_id: mediaIds[1], start_time: "12:00", end_time: "13:00" },
    { media_id: mediaIds[2], start_time: "20:00", end_time: "21:30" }
  ];

  for (const schedule of schedules) {
    const res = await fetch(`${API_BASE}/schedules`, {
      method: 'POST',
      headers,
      body: JSON.stringify(schedule)
    });
    const data = await res.json();
    console.log(`Scheduled: ${data.title} at ${data.start_time}`);
  }

  // Добавить рекламу
  console.log('\nAdding ads...');
  const ads = [
    {
      title: "Pre-roll Ad",
      url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      type: "video",
      placement: "pre-roll",
      duration: 15
    }
  ];

  for (const ad of ads) {
    const res = await fetch(`${API_BASE}/ads`, {
      method: 'POST',
      headers,
      body: JSON.stringify(ad)
    });
    const data = await res.json();
    console.log(`Added ad: ${data.title}`);
  }

  console.log('\n✅ Seed completed!');
}

seedData().catch(console.error);
```

**Использование:**

1. Войдите в админ-панель
2. Откройте DevTools (F12) → Console
3. Выполните: `localStorage.getItem('disney_tv_token')`
4. Скопируйте токен
5. Вставьте в `seed.js` вместо `YOUR_JWT_TOKEN_HERE`
6. Запустите: `node seed.js`

## Curl примеры

### Вход

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Ответ:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "admin"
}
```

Сохраните токен в переменную:
```bash
TOKEN="ваш-токен-здесь"
```

### Добавить медиа

```bash
curl -X POST http://localhost:3000/api/media \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Test Video",
    "url": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "duration": 596
  }'
```

### Добавить расписание

```bash
curl -X POST http://localhost:3000/api/schedules \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "media_id": 1,
    "start_time": "14:00",
    "end_time": "15:00"
  }'
```

### Добавить рекламу

```bash
curl -X POST http://localhost:3000/api/ads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Test Ad",
    "url": "https://example.com/ad.mp4",
    "type": "video",
    "placement": "pre-roll",
    "duration": 10
  }'
```

### Получить текущий эфир (публичный)

```bash
curl http://localhost:3000/api/stream/current
```

### Получить предстоящие программы

```bash
curl http://localhost:3000/api/stream/upcoming
```

## Демо расписание на день

### Понедельник - Пятница (Будни)

```
08:00-09:00  Утреннее шоу (Big Buck Bunny)
09:00-10:00  Новости (Elephant's Dream)
12:00-13:00  Обеденное кино (Sintel)
18:00-20:00  Вечерние мультфильмы (Big Buck Bunny)
20:00-22:00  Прайм-тайм фильм (Sintel)
22:00-00:00  Ночное кино (Elephant's Dream)
```

### Суббота - Воскресенье (Выходные)

```
10:00-12:00  Детские мультфильмы
14:00-16:00  Семейное кино
18:00-20:00  Развлекательное шоу
20:00-23:00  Вечерний блокбастер
```

## SQL для прямого добавления

Если хотите добавить данные напрямую в SQLite:

```sql
-- Добавить медиа
INSERT INTO media (title, url, source_type, duration, thumbnail) VALUES
('Big Buck Bunny', 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', 'video', 596, 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg'),
('Elephant Dream', 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', 'video', 653, 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg');

-- Добавить расписание
INSERT INTO schedules (media_id, start_time, end_time, priority, active) VALUES
(1, '08:00', '09:00', 5, 1),
(2, '12:00', '13:00', 5, 1);

-- Добавить рекламу
INSERT INTO ads (title, url, type, placement, duration, active) VALUES
('Sample Ad', 'http://example.com/ad.mp4', 'video', 'pre-roll', 10, 1);
```

Выполнение:
```bash
sqlite3 disney-tv.db < sample-data.sql
```

---

**Теперь у вас есть готовые примеры для быстрого тестирования системы!** 🎉
