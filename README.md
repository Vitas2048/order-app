# Order Service

Fullstack-приложение для онлайн-заказа еды с каталогом товаров, корзиной, оформлением заказа и интеграцией платежной системы. Реализовано на современном стеке с использованием App Router, Server Actions и реляционной БД.

---

Проект так же развернут на платформе Vercel по ссылке https://order-app-bay-beta.vercel.app/

## Технологический стек

### Frontend
- **Next.js 16** (App Router, React Compiler) — SSR/SSG, маршрутизация, Server Actions
- **React 19** — UI-фреймворк
- **TypeScript 5.9** — типизация
- **Tailwind CSS v4** — утилитарный CSS
- **shadcn/ui + Radix UI** — доступные и кастомизируемые компоненты интерфейса
- **Lucide React** — иконки
- **Zustand** — глобальное состояние (корзина, фильтры)
- **React Hook Form + Zod** — валидация и управление формами

### Backend & Data
- **Next.js Server Actions + API Routes** — бизнес-логика и эндпоинты
- **Prisma ORM 7.6** — работа с БД, миграции, типобезопасные запросы
- **PostgreSQL** — реляционная база данных (адаптер `@prisma/adapter-pg`)
- **NextAuth v4** — аутентификация (OAuth Google/GitHub + Credentials)
- **bcrypt** — хеширование паролей

### Интеграции
- **ЮKassa API** — прием онлайн-платежей
- **Resend + React Email** — транзакционные email-письма (ссылки на оплату, верификация)
- **DaData** — автокомплит адресов при оформлении заказа
- **react-insta-stories** — stories-карусель в интерфейсе

### Инфраструктура (ветка dockerised)
- **Docker Compose** — контейнеризация приложения и БД
- **Grafana** — мониторинг и дашборды (прикреплена папка provisioning)

---

## Основной функционал

### Каталог товаров
- Категории товаров с фильтрацией по цене, ингредиентам и типу/размеру
- Поиск товаров в реальном времени
- Карточки товаров с изображениями, составом и вариантами
- Stories-блок для акций и новинок
- **Parallel Routes (`@modal`)** — быстрый просмотр товара в модальном окне без ухода с каталога

### Корзина
- Добавление товаров с выбором ингредиентов, размера и типа
- Анонимная корзина (по `cartToken` в cookie) с возможностью миграции в профиль
- Автоматический пересчет стоимости с учетом добавок
- Drawer-интерфейс корзины с анимациями

### Оформление заказа
- Многошаговая форма доставки с валидацией (Zod)
- Автодополнение адреса через DaData
- Подсчет итоговой стоимости на боковой панели
- Создание заказа через Server Actions

### Платежи
- Интеграция **ЮKassa** — редирект на страницу оплаты
- Хранение `paymentId` и статуса заказа (PENDING / COMPLETED / CANCELLED)
- Email-уведомление со ссылкой на оплату

### Аутентификация и авторизация
- **OAuth** — вход через Google и GitHub
- **Email/Password** — регистрация с верификацией через 6-значный код
- **Ролевая модель** — разделение прав ADMIN / USER
- JWT-сессии с кастомными callback'ами NextAuth
- Защищенные роуты и middleware-логика

### Личный кабинет
- Просмотр истории заказов
- Редактирование профиля (ФИО, email, смена пароля)
- Привязка корзины к авторизованному пользователю

### Администрирование (Dashboard)
- Отдельная группа роутов `(dashboard)`
- Управление заказами и контентом

---

## Архитектура проекта

```
order-app/
├── app/
│   ├── (root)/           # Публичная часть: каталог, товар, профиль, @modal
│   ├── (checkout)/       # Оформление заказа (отдельный layout)
│   ├── (dashboard)/      # Админ-панель
│   ├── api/              # REST эндпоинты (cart, products, stories, users...)
│   └── actions.ts        # Server Actions (createOrder, registerUser, updateUserInfo)
├── prisma/
│   ├── schema.prisma     # Модели: User, Product, Order, Cart, Ingredient, Story...
│   └── seed.ts           # Наполнение тестовыми данными
├── shared/
│   ├── components/       # UI-компоненты (shadcn/ui + кастомные)
│   ├── lib/              # Утилиты (платежи, email, работа с корзиной)
│   ├── hooks/            # Кастомные React-хуки
│   └── const/            # Схемы валидации, auth-options
└── monitoring/grafana/   # Дашборды и datasource-конфигурация
```

---

## Запуск проекта

```bash
# Установка зависимостей
npm install

# Настройка переменных окружения (.env)
# DATABASE_URL, NEXT_AUTH_SECRET, PAYMENT_STORE_ID, PAYMENT_API и др.

# Применение миграций Prisma
npx prisma db push
npx prisma db seed

# Запуск dev-сервера
npm run dev
```

Или через Docker Compose (ветка dockerised):
```bash
docker-compose up --build
```

---

## Модели данных (Prisma)

- **User** — пользователи с ролями, OAuth-провайдерами, статусом верификации
- **Category / Product / ProductItem** — категории, товары и их варианты (размер/тип)
- **Ingredient** — ингредиенты с ценами, связь Many-to-Many с товарами и корзиной
- **Cart / CartItem** — корзина (токен- и user-based) с элементами и добавками
- **Order** — заказы с JSON-сериализацией позиций, статусом и paymentId
- **Story / StoryItem** — stories-контент
- **VerificationCode** — коды подтверждения email
