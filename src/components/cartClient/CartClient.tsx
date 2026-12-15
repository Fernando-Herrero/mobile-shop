"use client";

import { useCartContext } from "@/context/CartContext";
import "./CartClient.css";
import PhoneCardCart from "@/components/phoneCardCart/PhoneCardCart";
import Link from "next/link";

export default function CartClient() {
    const { totalItems, cart, removeFromCart } = useCartContext();

    const totalPrice = cart.reduce(
        (acc, item) => acc + item.price * (item.quantity || 1),
        0,
    );
    return (
        <div className="shop-container cart-wrapper">
            <header>
                <span className="shop-text fs-20 uppercase">
                    carrito ({totalItems})
                </span>
            </header>
            {totalItems > 0 ? (
                <div className="cart-main-content">
                    <div className="product-cart-container">
                        {cart.map((phone) => (
                            <PhoneCardCart
                                key={phone.id}
                                phone={phone}
                                onRemove={removeFromCart}
                            />
                        ))}
                    </div>

                    <div className="info-cart-container">
                        <Link href="/" className="continue-shopping-link">
                            <button className="shop-btn shop-text fs-10 continue-shopping-btn">
                                seguir comprando
                            </button>
                        </Link>

                        <div className="price-cart-container">
                            <p className="shop-text fs-14 total-price-text uppercase">
                                total
                            </p>
                            <span className="shop-text fs-14 total-price-text">
                                {totalPrice} eur
                            </span>
                        </div>

                        <button className="shop-btn shop-text fs-10 pay-btn">
                            pagar
                        </button>
                    </div>
                </div>
            ) : (
                <div className="empty-cart-state">
                    <Link href="/" className="continue-shopping-link is-empty">
                        <button className="shop-btn shop-text fs-10 continue-shopping-btn">
                            seguir comprando
                        </button>
                    </Link>
                </div>
            )}
        </div>
    );
}
