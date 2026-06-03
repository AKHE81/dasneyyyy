# Установка вотермарки Disney Channel

## Важно

Изображение вотермарки Disney Channel, которое вы предоставили, необходимо добавить вручную.

## Шаги по установке

1. **Сохраните изображение Disney Channel**
   - Скачайте изображение с логотипом Disney Channel
   - Убедитесь, что фон прозрачный (формат PNG)

2. **Поместите в проект**
   ```
   Сохраните файл как: public/disney-logo.png
   ```

3. **Оптимизация изображения**
   - Рекомендуемый размер: 200x100px или больше
   - Формат: PNG с прозрачностью
   - Размер файла: < 100KB для быстрой загрузки

4. **Проверка**
   - Откройте страницу TV
   - Вотермарка должна отображаться в левом верхнем углу плеера
   - Полупрозрачная (opacity: 70%)

## Альтернативные варианты

### Если у вас нет изображения

Вы можете:
1. Использовать текстовую вотермарку
2. Создать SVG логотип
3. Использовать CSS градиент

### Текстовая вотермарка

Замените в `public/index.html`:

```html
<!-- Вместо -->
<div class="absolute top-4 left-4 z-30 opacity-70">
  <img src="disney-logo.png" alt="Disney Channel" class="h-16">
</div>

<!-- Используйте -->
<div class="absolute top-4 left-4 z-30 opacity-70 bg-blue-600 px-4 py-2 rounded-lg">
  <span class="text-white font-bold text-xl">DISNEY TV</span>
</div>
```

### SVG логотип

```html
<div class="absolute top-4 left-4 z-30 opacity-70">
  <svg width="120" height="60" viewBox="0 0 120 60">
    <text x="10" y="40" font-family="Arial" font-size="24" font-weight="bold" fill="white">
      Disney TV
    </text>
  </svg>
</div>
```

## Настройка позиции и стиля

### Изменить позицию

В `public/index.html` измените классы:

```html
<!-- Правый верхний угол -->
<div class="absolute top-4 right-4 z-30 opacity-70">

<!-- Левый нижний угол -->
<div class="absolute bottom-4 left-4 z-30 opacity-70">

<!-- По центру сверху -->
<div class="absolute top-4 left-1/2 transform -translate-x-1/2 z-30 opacity-70">
```

### Изменить прозрачность

```html
<!-- Менее прозрачный -->
<div class="... opacity-90">

<!-- Более прозрачный -->
<div class="... opacity-50">

<!-- Полностью непрозрачный -->
<div class="... opacity-100">
```

### Изменить размер

```html
<!-- Маленький -->
<img src="disney-logo.png" class="h-10">

<!-- Средний (по умолчанию) -->
<img src="disney-logo.png" class="h-16">

<!-- Большой -->
<img src="disney-logo.png" class="h-24">
```

## Анимированная вотермарка

Для добавления анимации добавьте в `public/styles.css`:

```css
@keyframes pulse-watermark {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 0.9; }
}

.watermark-animated {
  animation: pulse-watermark 3s ease-in-out infinite;
}
```

И добавьте класс в HTML:

```html
<div class="absolute top-4 left-4 z-30 watermark-animated">
  <img src="disney-logo.png" alt="Disney Channel" class="h-16">
</div>
```

## Условное отображение

Если хотите скрывать вотермарку на определённых устройствах:

```html
<!-- Скрыть на мобильных -->
<div class="absolute top-4 left-4 z-30 opacity-70 hidden md:block">

<!-- Показать только на мобильных -->
<div class="absolute top-4 left-4 z-30 opacity-70 block md:hidden">
```

## Использование изображения из интернета

Если вы хотите использовать изображение с внешнего URL:

```html
<div class="absolute top-4 left-4 z-30 opacity-70">
  <img src="https://example.com/path-to-disney-logo.png" alt="Disney Channel" class="h-16">
</div>
```

**Примечание:** Убедитесь, что у вас есть права на использование изображения!
