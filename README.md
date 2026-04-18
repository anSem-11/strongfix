# StrongFix — Сайт ремонта и обслуживания тренажёров

Production-ready сайт. Next.js 14 + TypeScript + Tailwind CSS v3 + Framer Motion.

## Быстрый старт

```bash
cp .env.example .env.local
npm install
npm run dev
```

---

## Как заменить заглушки на реальные фото

Все фото идут через реестр `src/content/media.ts`. Пока src=null — показывается плейсхолдер.

### Шаг за шагом

1. Положить файл в `/public/images/<папка>/<имя>.jpg`
2. Открыть `src/content/media.ts`
3. Найти нужный слот по ID (список — на `/dev/media` в dev-режиме)
4. Поменять `src: null` → `src: '/images/папка/имя.jpg'`
5. Сохранить — реальное фото подставится автоматически

Карта всех слотов с описаниями и статусом: `http://localhost:3000/dev/media`

---

## Переменные окружения

Скопируйте `.env.example` в `.env.local` и заполните:

| Переменная | Описание |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Токен бота (создать через @BotFather) |
| `TELEGRAM_CHAT_ID` | ID чата для получения заявок |
| `RESEND_API_KEY` | API-ключ resend.com |
| `LEAD_EMAIL_TO` | Email получателя заявок |
| `LEAD_EMAIL_FROM` | Email отправителя (домен верифицирован в Resend) |
| `NEXT_PUBLIC_SITE_URL` | URL сайта (для sitemap и OG) |
| `NEXT_PUBLIC_YM_ID` | ID счётчика Яндекс.Метрики |
| `NEXT_PUBLIC_GTM_ID` | ID Google Tag Manager |

---

## TODO: заменить контактные данные

Найдите в коде пометки `// TODO:` и замените:

- **Телефон** `+7 (999) 123-45-67` → Header, Footer, StickyMobileCTA, contacts/page.tsx, FAQ.tsx
- **Email** `hello@strongfix.ru` → Footer, contacts/page.tsx
- **Telegram** `@strongfix_spb` → Footer, contacts/page.tsx
- **Адрес и часы** → lib/seo.ts (JSON-LD LocalBusiness)

---

## Скрипты

```bash
npm run dev     # dev-сервер
npm run build   # production-сборка
npm run start   # production-сервер
npm run lint    # ESLint
```
