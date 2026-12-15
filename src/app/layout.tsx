import type { Metadata } from "next";

import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import { CartProvider } from "@/context/CartContext";
import { SHOP, whatsappUrl } from "@/config/shop";

export const metadata: Metadata = {
    title: `${SHOP.name} · ${SHOP.tagline}`,
    description: SHOP.description,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body suppressHydrationWarning={true}>
                <CartProvider>
                    <Navbar />
                    {children}
                    <footer className="shop-footer">
                        <p className="shop-footer-name">{SHOP.name}</p>
                        <p>{SHOP.address}</p>
                        <p>{SHOP.hours}</p>
                        <p>
                            Tel. {SHOP.phone} ·{" "}
                            <a
                                href={whatsappUrl("Hola, tengo una consulta")}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                WhatsApp
                            </a>
                        </p>
                    </footer>
                </CartProvider>
            </body>
        </html>
    );
}
