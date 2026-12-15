import Image from "next/image";
import Link from "next/link";
import "./home.css";
import { getBrands, getProducts } from "@/services/api";
import PhoneGrid from "@/components/phoneGrid/PhoneGrid";
import { SHOP, whatsappUrl } from "@/config/shop";

interface HomeProps {
    searchParams: Promise<{ search?: string; brand?: string }>;
}

const HERO_IMAGES = [
    "/images/APL-I15PM-titanio-natural.webp",
    "/images/SMG-S24U-titanium-violet.webp",
    "/images/GPX-8A-celeste.webp",
];

export default async function Home({ searchParams }: HomeProps) {
    const { search = "", brand = "" } = await searchParams;
    const phones = await getProducts(search, brand);
    const brands = await getBrands();
    const isFiltering = Boolean(search || brand);

    return (
        <main>
            {!isFiltering && (
                <>
                    <section className="hero">
                        <div className="hero-text">
                            <p className="hero-kicker">{SHOP.tagline}</p>
                            <h1 className="hero-title">
                                Tu móvil nuevo,
                                <br />o el de siempre <em>como nuevo</em>.
                            </h1>
                            <p className="hero-description">
                                {SHOP.description}
                            </p>
                            <div className="hero-actions">
                                <a
                                    className="btn btn-whatsapp"
                                    href={whatsappUrl(
                                        "Hola, quería información sobre un móvil",
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Escríbenos por WhatsApp
                                </a>
                                <a className="btn btn-outline" href="#catalogo">
                                    Ver móviles
                                </a>
                            </div>
                        </div>
                        <div className="hero-phones" aria-hidden="true">
                            {HERO_IMAGES.map((src) => (
                                <div key={src} className="hero-phone">
                                    <Image
                                        src={src}
                                        alt=""
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 40vw, 20vw"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>

                    <ul className="highlights">
                        {SHOP.highlights.map((item) => (
                            <li key={item.title} className="highlight">
                                <strong>{item.title}</strong>
                                <span>{item.text}</span>
                            </li>
                        ))}
                    </ul>

                    <section className="repairs" id="reparaciones">
                        <div className="section-heading">
                            <p className="hero-kicker">Servicio técnico</p>
                            <h2>Te lo arreglamos en el día</h2>
                            <p>
                                Precios orientativos. Pide presupuesto sin
                                compromiso con tu modelo exacto.
                            </p>
                        </div>
                        <ul className="repairs-grid">
                            {SHOP.repairs.map((repair) => (
                                <li key={repair.name} className="repair-card">
                                    <span className="repair-name">
                                        {repair.name}
                                    </span>
                                    <span className="repair-price">
                                        {repair.price === 0
                                            ? "Gratis"
                                            : `desde ${repair.price} €`}
                                    </span>
                                    <span className="repair-time">
                                        Listo en {repair.time}
                                    </span>
                                    <a
                                        className="repair-link"
                                        href={whatsappUrl(
                                            `Hola, quería presupuesto para: ${repair.name}. Mi móvil es un `,
                                        )}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Presupuesto →
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </section>
                </>
            )}

            <section className="shop-container catalog" id="catalogo">
                <div className="section-heading">
                    <p className="hero-kicker">Catálogo</p>
                    <h2>Móviles en tienda</h2>
                </div>
                <nav className="brand-filter" aria-label="Filtrar por marca">
                    <Link
                        href="/#catalogo"
                        className={`brand-chip ${brand ? "" : "is-active"}`}
                    >
                        Todas
                    </Link>
                    {brands.map((name) => (
                        <Link
                            key={name}
                            href={`/?brand=${encodeURIComponent(name)}#catalogo`}
                            className={`brand-chip ${brand === name ? "is-active" : ""}`}
                        >
                            {name}
                        </Link>
                    ))}
                </nav>
                <PhoneGrid phones={phones} resultsCount={phones.length} />
            </section>
        </main>
    );
}
