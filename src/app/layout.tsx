import type { Metadata } from "next";

import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import { CartProvider } from "@/context/CartContext";
import { SHOP, whatsappUrl } from "@/config/shop";

export const metadata: Metadata = {
    title: `${SHOP.name} · ${SHOP.tagline}`,
    description: SHOP.description,
    openGraph: {
        title: SHOP.name,
        description: SHOP.description,
        locale: "es_ES",
        type: "website",
    },
};

// Datos para que Google entienda que es una tienda local (búsquedas "cerca de mí")
const localBusiness = {
    "@context": "https://schema.org",
    "@type": "MobilePhoneStore",
    name: SHOP.name,
    description: SHOP.description,
    address: SHOP.address,
    telephone: SHOP.phone,
    openingHours: "Mo-Sa 10:00-14:00, Mo-Sa 17:00-20:30",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body suppressHydrationWarning={true}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(localBusiness),
                    }}
                />
                <CartProvider>
                    <Navbar />
                    {children}
                    <footer className="shop-footer">
                        <div className="shop-footer-info">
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
                        </div>
                        <iframe
                            className="shop-footer-map"
                            title={`Mapa de ${SHOP.name}`}
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(SHOP.address)}&output=embed`}
                            loading="lazy"
                        />
                    </footer>
                    <a
                        className="whatsapp-float"
                        href={whatsappUrl("Hola, tengo una consulta")}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Escríbenos por WhatsApp"
                    >
                        <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5z" />
                        </svg>
                    </a>
                </CartProvider>
            </body>
        </html>
    );
}
