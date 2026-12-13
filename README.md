# Alpine Ascent: climbing accessories shop

A small React (Vite) project with the climbing accessories shop and cart.

Source: the shop components, styles, product data and images were copied unchanged from
https://github.com/masadhaque-ux/Apline-Ascent (code by that repo's owner). Only `App.jsx`,
`main.jsx`, `index.css`, `index.html` and the Vite config were added here to make it run on its own.

## Run it

```
npm install
npm run dev
```

Open the address that Vite prints (usually http://localhost:5173).
`npm run build` makes the production version in the `dist` folder.

## What is in the project

- `src/App.jsx` : holds the cart (state saved in localStorage) and switches between the Shop and Cart pages.
- `src/Accessories.jsx` : the shop page. Loads `product.json`, shows category buttons and the product grid, opens the detail view.
- `src/ProductCard.jsx` : one product card (image, name, price, View Details and Add to Cart).
- `src/ProductDetail.jsx` : the detail view with quantity and Add to Cart.
- `src/CartPage.jsx` : the cart page (list, quantity change, remove, total).
- `src/accessories.css`, `src/cart.css`, `src/index.css` : styles.
- `public/src/js/product.json` : 43 products (Bags, Footwear, Climbing Gear, Safety, Clothing, Accessories).
- `public/src/assets/images` : the 43 product pictures.

## Why the data is inside `public`

`Accessories.jsx` loads the products with `fetch("src/js/product.json")`, and `ProductCard.jsx` uses
image paths that start with `src/assets/images`. Files in Vite's `public` folder are copied as they are,
so keeping the data and images at `public/src/...` makes these paths work in both
`npm run dev` and the production build, without changing the copied components.

## How the data flows (for the viva)

1. `App.jsx` keeps the `cart` list in state and passes functions (`onAddToCart`, `onRemove`, `onQuantityChange`) down as props.
2. `Accessories.jsx` fetches `product.json` once (`useEffect`) and filters it by the selected category (`useState`).
3. Clicking Add to Cart calls `handleAddToCart` in `App.jsx`, which adds or increases the item and opens the cart page.
4. `CartPage.jsx` only displays the cart it receives and calls back to change or remove items.
