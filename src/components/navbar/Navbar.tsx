"use client";

import Image from "next/image";
import Link from "next/link";
import "./Navbar.css";
import dynamic from "next/dynamic";
import { SHOP } from "@/config/shop";

const CartCounter = dynamic(() => import("../cartCounter/CartCounter"), {
    ssr: false,
    loading: () => (
        <Image
            src="/icons/cart-empty.svg"
            alt="Cargando..."
            width={18}
            height={18}
        />
    ),
});

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link href="/" aria-label="Ir a inicio" className="navbar-logo">
                {SHOP.name}
            </Link>

            <Link
                href="/cart"
                aria-label="Carrito de compras"
                className="cart-link-nav"
            >
                <CartCounter />
            </Link>
        </nav>
    );
}
