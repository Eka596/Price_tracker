# Price_tracker

Система учета товаров

![Демо](demo.png)

---

## Содержание
- [Технологии](#технологии)
- [Установка](#установка)
- [Запуск](#запуск)
- [API](#api)
- [Лицензия и автор](#лицензия-и-автор)

---

## Технологии

- **Бэкенд:** Node.js, Express
- **База данных:** PostgreSQL
- **Переменные окружения:** dotenv

---

## Установка

1. Установите необходимые программы (если ещё нет)

- [Node.js](https://nodejs.org/en/download)
- [PostgreSQL](https://www.postgresql.org/download/)
- [pgAdmin](https://www.pgadmin.org/) (опционально)

2. Создайте базу данных `PriceTracker`. Удобнее всего через **pgAdmin**: правый клик по "Databases" → Create → Database.  
   Альтернатива в терминале: `createdb -U postgres PriceTracker`.

3. Скачайте исходный код (ZIP-архив) и распакуйте, либо клонируйте репозиторий:
   ```bash
   git clone https://github.com/Eka596/Price_tracker.git
   cd PriceTracker
   ```

4. Установите зависимости проекта:
   ```bash
   npm install
   ```

5. В корне проекта создайте файл .env и пропишите настройки подключения:
   ```bash
   DB_HOST=localhost
   PORT=5432
   DB_NAME=PriceTracker
   DB_USER=postgres
   DB_PASSWORD=ваш_пароль
   ```

## Запуск

1. Откройте терминал в корневой папке проекта и выполните:
   ```bash
   npm start
   ```

2. После этого откройте браузер и перейдите по адресу http://localhost:3000

## API

- POST /api/products - добавить продукт в БД
- GET /api/products - получить список всех продуктов в формате JSON
- GET /api/products/:id - получить продукт по id
- DELETE /api/products/delete - удалить продукт
- PATCH /api/products/:id - изменить информацию о продукте

## Лицензия и автор

Проект распространяется под лицензией **MIT**
Автор: aishiteka