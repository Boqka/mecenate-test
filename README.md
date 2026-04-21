# Mecenate

Мобильное приложение на React Native (Expo) с лентой контента и MobX-стейтом.

## Стек

- **React Native** + **Expo Router** (file-based навигация)
- **MobX** — управление состоянием
- **TanStack Query** — кеширование и загрузка данных
- **TypeScript**

## Структура проекта

```
app/          # Экраны и роутинг (Expo Router)
components/   # UI-компоненты (feed, icons, ui)
services/     # API-слой
stores/       # MobX-сторы (FeedStore, AuthStore — генерация сессионного токена)
hooks/        # Кастомные хуки
types/        # TypeScript-типы
utils/        # Вспомогательные утилиты
constants/    # Константы
```

## Установка и запуск

```bash
npm install
```

```bash
npx expo start
```

```bash
# iOS
npx expo start --ios

# Android
npx expo start --android

# Web
npx expo start --web
```

