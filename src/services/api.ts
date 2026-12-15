import products from "@/data/products.json";
import { ProductDetail, ProductList } from "@/types/products.types";

const catalog = products as ProductDetail[];

export async function getProducts(search?: string): Promise<ProductList[]> {
    const term = search?.trim().toLowerCase() ?? "";

    const matches = catalog.filter((phone) =>
        `${phone.brand} ${phone.name}`.toLowerCase().includes(term),
    );

    return matches.map(({ id, brand, name, basePrice, imageUrl }) => ({
        id,
        brand,
        name,
        basePrice,
        imageUrl,
    }));
}

export async function getProductById(id: string): Promise<ProductDetail> {
    const product = catalog.find((phone) => phone.id === id);
    if (!product) throw new Error("Error fetching product");
    return product;
}
