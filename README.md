# MODÉRANE — Modern Minimalist Fashion Storefront

An editorial luxury apparel & everyday essentials e-commerce storefront built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, and Bun.

## Key Features
- **45 Static Routes:** Home, Women's Collection, Men's Collection, 27 individual Product Detail Pages (`/shop/[slug]`), Editorial Journal + 7 full stories (`/journal/[slug]`), About Us, FAQ, Contact, 4 Legal policy pages, and custom 404.
- **Signature Editorial Motion:** Verbatim `0.9s cubic-bezier(0.22, 1, 0.36, 1)` scroll-reveal cascades (`threshold: 0.2`), signature pill-button dot-to-dash hover expansion (`6px -> 18px` over `0.4s`), `ProductCard` `1.05x` zoom (`0.7s`) with floating `"View piece"` tag (`0.4s`), `CategoryCard` `1.04x` zoom (`0.9s`), `BenefitCard` surface lift (`0.4s`), and seamless infinite dark marquee ticker.
- **Full E-Commerce Interactivity:** Persistent slide-out Shopping Bag with live item count, quantity controls, complimentary shipping threshold progress (`$100`), live catalog Search modal, Account drawer, Size Guide modal, color/size selectors, Load More / category browsing, FAQ accordions, and interactive Newsletter & Contact forms.

## Tech Stack
- **Framework:** Next.js 15.5 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + `next/font/google` (`Inter`)
- **Package Manager:** Bun

## Local Development
```bash
bun install
bun run dev
```
Open `http://localhost:3107`.
