# Склад магазина — dashboard

Дашборд склада на Vite + React 19 + shadcn/ui + Tailwind CSS v4 + [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).

Что умеет:

- показатели склада: количество позиций, единиц товара, стоимость остатков, сколько товаров заканчивается;
- таблица товаров с поиском, фильтром по категории и фильтром «только проблемные»;
- приход и списание по одной единице (кнопки `+` / `−`), удаление товара;
- форма прихода нового товара с проверкой полей.

## Команды

```sh
npm install
npm run dev       # локальная разработка (Vite + workerd)
npm run build     # проверка типов и сборка
npm run preview   # предпросмотр сборки в runtime Workers
npm run deploy    # деплой через cf CLI
```

## Дерево компонентов

```
App                                  — состояние: products, filters
└── DashboardLayout (children)       — шапка страницы + контент
    ├── [actions] Badge
    ├── StatsGrid                    — считает показатели из products
    │   └── StatCard ×4 (children)   — подпись + значение через children
    ├── Section «Товары на складе» (children)
    │   ├── Filters                  — контролируемый: value + onChange от App
    │   │   └── Field ×2 (children)
    │   │       ├── Input (поиск)
    │   │       └── select (категория)
    │   └── ProductTable (children)  — шапка таблицы, строки через children
    │       └── ProductRow ×N
    │           ├── Button − / Button +
    │           ├── StockBadge
    │           │   └── Badge
    │           └── Button «Удалить»
    └── Section «Приход нового товара» (children)
        └── ProductForm              — контролируемая форма со своим state
            ├── Field ×5 (children)
            │   ├── Input (название, остаток, минимум, цена)
            │   └── select (категория)
            └── Button «Добавить товар»
```

## Контролируемые компоненты

- **ProductForm** — каждое поле получает `value` из `useState` формы и меняет его через `onChange`. Ввод проверяется функцией `validate`, ошибки показываются после первой отправки, после добавления форма очищается.
- **Filters** — собственного состояния нет. Значения фильтров хранит `App` и передаёт их вниз через `value` / `onChange` (подъём состояния).

## Компоненты с children

| Компонент | Что передаётся через `children` |
| --- | --- |
| `DashboardLayout` | всё содержимое страницы под шапкой |
| `Section` | содержимое карточки (фильтры + таблица, форма) |
| `StatCard` | значение показателя (можно передать разметку) |
| `ProductTable` | строки `ProductRow` |
| `Field` | любое поле ввода: `Input` или `select` |

## Структура

```
src/
├── App.tsx
├── data/products.ts            — тип Product, стартовые данные, getStatus, formatMoney
├── components/
│   ├── layout/
│   │   ├── DashboardLayout.tsx
│   │   └── Section.tsx
│   ├── dashboard/
│   │   ├── StatsGrid.tsx
│   │   ├── StatCard.tsx
│   │   ├── Filters.tsx
│   │   ├── Field.tsx
│   │   ├── ProductTable.tsx
│   │   ├── ProductRow.tsx
│   │   ├── StockBadge.tsx
│   │   └── ProductForm.tsx
│   └── ui/                     — компоненты shadcn/ui (button, badge, card, input)
worker/index.ts                 — Cloudflare Worker (GET /api/hello)
cloudflare.config.ts            — конфигурация Worker
```
