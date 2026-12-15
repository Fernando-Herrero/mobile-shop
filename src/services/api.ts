import products from "@/data/products.json";
import { ProductDetail, ProductList } from "@/types/products.types";

const catalog = products as ProductDetail[];

export async function getProducts(
    search?: string,
    brand?: string,
): Promise<ProductList[]> {
    const term = search?.trim().toLowerCase() ?? "";

    const matches = catalog.filter(
        (phone) =>
            (!brand || phone.brand === brand) &&
            `${phone.brand} ${phone.name}`.toLowerCase().includes(term),
    );

    return matches.map(
        ({ id, brand, name, basePrice, imageUrl, badge, oldPrice }) => ({
            id,
            brand,
            name,
            basePrice,
            imageUrl,
            badge,
            oldPrice,
        }),
    );
}

export async function getBrands(): Promise<string[]> {
    return [...new Set(catalog.map((phone) => phone.brand))].sort();
}

export async function getProductById(
    id: string,
): Promise<ProductDetail | undefined> {
    return catalog.find((phone) => phone.id === id);
}
