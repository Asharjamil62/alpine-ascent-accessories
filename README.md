# Climbing accessories, copied from masadhaque-ux/Apline-Ascent

Source: https://github.com/masadhaque-ux/Apline-Ascent (code by that repo's owner; copied as-is, not edited).

## What is in this folder
- src/Accessories.jsx : the shop page. Loads product.json, shows category buttons and the product grid, opens the detail view.
- src/ProductCard.jsx : one product card (image, name, price, View and Add to cart buttons).
- src/ProductDetail.jsx : the detail view with quantity and Add to cart.
- src/CartPage.jsx : the cart page (list, quantity change, remove, total).
- src/accessories.css and src/cart.css : the styles.
- src/js/product.json : 43 products (Bags, Footwear, Climbing Gear, Safety, Clothing, Accessories).
- src/assets/images : the 43 product pictures.

## How it is wired in the original App.jsx
Accessories and CartPage get their data and actions as props. The cart itself lives in App.jsx (state kept in localStorage).

```jsx
import Accessories from "./Accessories";
import CartPage from "./CartPage";

    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("alpineCart") || "[]");
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("alpineCart", JSON.stringify(cart));
    }, [cart]);


    const handleAddToCart = (product, quantity = 1) => {
        setCart((currentCart) => {
            const existing = currentCart.find(
                (item) => String(item.id) === String(product.id)
            );
            if (existing) {
                return currentCart.map((item) =>
                    String(item.id) === String(product.id)
                        ? { ...item, quantity: Number(item.quantity || 1) + Number(quantity || 1) }
                        : item
                );
            }
            return [...currentCart, { ...product, quantity: Number(quantity || 1) }];
        });
        setCurrentPage("cart");
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    const handleRemoveFromCart = (productId) => {
        setCart((currentCart) =>
            currentCart.filter((item) => String(item.id) !== String(productId))
        );
    };

    const handleQuantityChange = (productId, quantity) => {
        setCart((currentCart) =>
            currentCart.map((item) =>
                String(item.id) === String(productId)
                    ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
                    : item
            )
        );
    };

    const cartCount = cart.reduce(
        (total, item) => total + Number(item.quantity || 1),
        0
    );

    return (

// inside the page switch:
{currentPage === "accessories" && (
    <Accessories onAddToCart={handleAddToCart} onGoToCart={() => setCurrentPage("cart")} />
)}
{currentPage === "cart" && (
    <CartPage cart={cart} onRemove={handleRemoveFromCart}
        onQuantityChange={handleQuantityChange} onNavigate={setCurrentPage} />
)}
```

## Things to know
- Accessories.jsx loads the data with fetch("src/js/product.json"). That works while running npm run dev, but a production build does not copy src/ files. For a build, move product.json into the public folder and fetch "/product.json" (or import it).
- Image paths in product.json also start with src/assets/images, so they have the same build issue.
- The navbar shows the cart count from the cart array in App.jsx (cartCount).
