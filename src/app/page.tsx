import { getProducts } from "@/services/api";
import { ProductList } from "@/types/products.types";
import PhoneGrid from "@/components/phoneGrid/PhoneGrid";
import { SHOP, whatsappUrl } from "@/config/shop";

interface HomeProps {
    searchParams: Promise<{ search?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
    const query = (await searchParams).search || "";
    const phones: ProductList[] = await getProducts(query);
    return (
        <main className="shop-container">
            {!query && (
                <section className="shop-hero">
                    <p className="shop-text fs-12">{SHOP.tagline}</p>
                    <h1 className="shop-hero-title">{SHOP.name}</h1>
                    <p className="shop-hero-description">{SHOP.description}</p>
                    <ul className="shop-hero-services">
                        {SHOP.services.map((service) => (
                            <li key={service}>{service}</li>
                        ))}
                    </ul>
                    <a
                        className="shop-hero-cta shop-text fs-12"
                        href={whatsappUrl("Hola, quería información sobre un móvil")}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Escríbenos por WhatsApp
                    </a>
                </section>
            )}
            <PhoneGrid phones={phones} resultsCount={phones.length} />
        </main>
    );
}
