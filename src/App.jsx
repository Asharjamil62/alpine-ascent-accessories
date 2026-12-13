import React, { useState, useEffect } from "react";
import Accessories from "./Accessories";
import CartPage from "./CartPage";

function App() {
    // Which page is showing: "accessories" (the shop) or "cart"
    const [currentPage, setCurrentPage] = useState("accessories");

    // The cart is a list of products. We start from what was saved in localStorage.
    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("alpineCart") || "[]");
        } catch {
            return [];
        }
    });

    // Every time the cart changes, save it in the browser.
    useEffect(() => {
        localStorage.setItem("alpineCart", JSON.stringify(cart));
    }, [cart]);

    // Add a product. If it is already in the cart, only increase its quantity.
    function handleAddToCart(product, quantity = 1) {
        setCart((currentCart) => {
            const existing = currentCart.find((item) => String(item.id) === String(product.id));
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
        window.scrollTo(0, 0);
    }

    function handleRemoveFromCart(productId) {
        setCart((currentCart) => currentCart.filter((item) => String(item.id) !== String(productId)));
    }

    function handleQuantityChange(productId, quantity) {
        setCart((currentCart) =>
            currentCart.map((item) =>
                String(item.id) === String(productId)
                    ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
                    : item
            )
        );
    }

    // Total number of items, shown on the Cart button
    const cartCount = cart.reduce((total, item) => total + Number(item.quantity || 1), 0);

    return (
        <>
            <nav className="simple-nav">
                <h2>ALPINE ASCENT</h2>
                <div>
                    <button className={currentPage === "accessories" ? "active" : ""} onClick={() => setCurrentPage("accessories")}>
                        Shop
                    </button>
                    <button className={currentPage === "cart" ? "active" : ""} onClick={() => setCurrentPage("cart")}>
                        Cart ({cartCount})
                    </button>
                </div>
            </nav>

            {currentPage === "accessories" && (
                <Accessories onAddToCart={handleAddToCart} onGoToCart={() => setCurrentPage("cart")} />
            )}

            {currentPage === "cart" && (
                <CartPage
                    cart={cart}
                    onRemove={handleRemoveFromCart}
                    onQuantityChange={handleQuantityChange}
                    onNavigate={setCurrentPage}
                />
            )}
        </>
    );
}

export default App;
