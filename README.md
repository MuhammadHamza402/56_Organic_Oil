# HB Organic Oil: storefront (frontend only)

React + TypeScript + Vite + Tailwind CSS v4 + React Router. No backend: products are mock data and the cart lives in the browser (localStorage). Layout is inspired by typical beauty/oil shop sites; all text, logo and images are original placeholders.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run lint
```

## Where to edit

| What | File |
| --- | --- |
| Brand name, phone, email, address, currency, announcement bar, WhatsApp | `src/config/brand.ts` |
| Products, sizes, prices, categories, testimonials | `src/data/products.ts` |
| Colours (forest green / gold / cream) | `@theme` block in `src/index.css` |
| Logo | `src/components/Logo.tsx` (swap the SVG for an `<img>`) |
| Hero banner | `src/components/Hero.tsx` |
| Home page sections | `src/pages/Home.tsx` |

## Real photos

Every product shows a generated placeholder bottle (marked "Placeholder"). To use a real photo, put the file in `public/images/` and set `image: '/images/mustard.jpg'` on the product in `src/data/products.ts`.

## Notes

- Prices are in Rs. (PKR), changed via `brand.currency`.
- The cart "Proceed to checkout" button and the contact form are demo only; connect them to a backend later.
- Phone, email, address, WhatsApp number and reviews are sample values: replace before going live.

## Structure

```
src/
  components/  Header, Footer, Hero, ProductCard, ProductImage, ...
  pages/       Home, Shop, ProductPage, CartPage, About, Contact, NotFound
  context/     Cart state (CartProvider, useCart)
  data/        products.ts
  config/      brand.ts
  lib/         format.ts
```
