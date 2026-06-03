# Примеры использования Disney TV

## Примеры URL для добавления

### YouTube
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
https://youtu.be/dQw4w9WgXcQ
https://www.youtube.com/shorts/xyz123
```

### RuTube
```
https://rutube.ru/video/abc123def456/
```

### Vimeo
```
https://vimeo.com/123456789
```

### Прямые ссылки на видео
```
https://example.com/video.mp4
https://cdn.example.com/movie.webm
```

### HLS Stream
```
https://example.com/stream/playlist.m3u8
```

### Аудио
```
https://example.com/audio.mp3
https://example.com/podcast.wav
```

## Примеры расписания

### Утреннее шоу (каждый день в 08:00)
```json
{
  "media_id": 1,
  "start_time": "08:00",
  "end_time": "09:00",
  "day_of_week": null,
  "repeat_mode": "daily"
}
```

### Вечерний фильм (только по пятницам)
```json
{
  "media_id": 2,
  "start_time": "20:00",
  "end_time": "22:00",
  "day_of_week": "friday",
  "repeat_mode": "weekly"
}
```

### Круглосуточный контент
```json
{
  "media_id": 3,
  "start_time": "00:00",
  "end_time": null,
  "day_of_week": null,
  "priority": 0
}
```

## Примеры рекламы

### Видео pre-roll (5 секунд)
```json
{
  "title": "Рекламный ролик",
  "url": "https://example.com/ad.mp4",
  "type": "video",
  "placement": "pre-roll",
  "duration": 5
}
```

### Баннер overlay (10 секунд)
```json
{
  "title": "Промо баннер",
  "url": "https://example.com/banner.png",
  "type": "image",
  "placement": "overlay",
  "duration": 10
}
```

### Аудио реклама
```json
{
  "title": "Аудио реклама",
  "url": "https://example.com/audio-ad.mp3",
  "type": "audio",
  "placement": "mid-roll",
  "duration": 15
}
```

## API примеры

### Добавить медиа через curl

```bash
curl -X POST http://localhost:3000/api/media \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Мой фильм",
    "url": "https://www.youtube.com/watch?v=abc123",
    "duration": 7200,
    "thumbnail": "https://example.com/thumb.jpg",
    "category": "movies",
    "tags": "action,adventure"
  }'
```

### Получить текущий контент

```bash
curl http://localhost:3000/api/stream/current
```

### Добавить расписание

```bash
curl -X POST http://localhost:3000/api/schedules \
  -H "Content-Type: application/json" \
  -d '{
    "media_id": 1,
    "start_time": "14:00",
    "end_time": "15:00",
    "day_of_week": "monday"
  }'
```

## JavaScript примеры

### Программное добавление медиа

```javascript
async function addVideo(title, url) {
  const response = await fetch('/api/media', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, url })
  });
  return response.json();
}

await addVideo('Мое видео', 'https://youtube.com/watch?v=123');
```

### Получение текущего эфира

```javascript
async function getCurrentStream() {
  const response = await fetch('/api/stream/current');
  const data = await response.json();
  console.log('Сейчас играет:', data.title);
  return data;
}
```

## Интеграция с внешними API

### Импорт плейлиста с YouTube

```javascript
// Псевдокод для импорта плейлиста
async function importPlaylist(playlistUrl) {
  // 1. Парсим playlist ID
  // 2. Получаем список видео через YouTube API
  // 3. Добавляем каждое видео через /api/media
  
  const videos = await getPlaylistVideos(playlistUrl);
  
  for (const video of videos) {
    await fetch('/api/media', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: video.title,
        url: video.url,
        duration: video.duration,
        thumbnail: video.thumbnail
      })
    });
  }
}
```

## Советы по использованию

### Оптимизация расписания

1. Используйте `priority` для важного контента
2. Оставляйте `end_time` пустым для автоматической длительности
3. Создайте fallback контент с приоритетом 0

### Управление рекламой

1. Pre-roll показывается перед основным контентом
2. Mid-roll можно триггерить по времени
3. Overlay накладывается поверх видео

### Производительность

1. Используйте CDN для медиа-файлов
2. Оптимизируйте изображения превью
3. Кэшируйте часто используемый контент
