# URL Shortener & Preview

Fullstack-приложение для сокращения ссылок с предпросмотром Open Graph метаданных.

cd url-shortener

# 1. Установить все зависимости (корень + backend + frontend)
npm install
npm run install:all

# 2. Создать файл окружения для бэкенда
cp backend/.env.example backend/.env

# 3. Инициализировать базу данных (SQLite через Prisma)
npm run setup

# 4. Запустить проект
npm run dev

- **Backend:** http://localhost:3001
- **Frontend:** http://localhost:5173 (proxy API-запросов на :3001)

## Ключевые решения

- Prisma ORM — типобезопасная работа с SQLite, автогенерация миграций.
- nanoid — компактные уникальные ID (8 символов, URL-safe).
- express-validator — декларативная серверная валидация входных данных.
- Дедупликация — повторное сокращение того же URL возвращает существующую запись.
- Vite proxy — бесшовная работа фронта и бэка в dev-режиме без CORS-проблем.
