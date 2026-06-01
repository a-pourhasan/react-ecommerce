# React E-commerce Store

Portfolio e-commerce app with **product listing**, **filters**, **product detail page**, and a **shopping cart powered by Redux Toolkit**.

## Features

- **Product list** — Grid with 12 mock products
- **Filters** — Search, category, price range, in-stock only, sort
- **Product detail** — Full description, quantity selector, related products
- **Cart (Redux)** — Add / remove / update quantity, order summary, free shipping over $100
- **Responsive** — Mobile-friendly layout

## Tech Stack

| Tool | Purpose |
| ---- | ------- |
| React 19 + TypeScript | UI |
| **Redux Toolkit** | Cart state (`cartSlice`) |
| React Redux | `useAppSelector` / `useAppDispatch` |
| React Router | `/`, `/products/:id`, `/cart` |
| Tailwind CSS v4 | Styling |
| Vite | Build tool |

## Redux Structure

```
src/store/
├── index.ts       # configureStore
├── cartSlice.ts   # addToCart, removeFromCart, updateQuantity, clearCart
└── hooks.ts       # typed hooks
```

Filters use local React state (`useProductFilters`) — only the **cart** is in Redux, as requested.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |

## Author

**Amirhosain** — [@a-pourhasan](https://github.com/a-pourhasan)

MIT
