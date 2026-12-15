import { getBrands, getProducts, getProductById } from "./api";

describe("API Services", () => {
    describe("getProducts", () => {
        it("should return the whole catalog without duplicates", async () => {
            const products = await getProducts();
            const ids = products.map((phone) => phone.id);

            expect(products).toHaveLength(20);
            expect(new Set(ids).size).toBe(ids.length);
        });

        it("should filter by brand or name, ignoring case", async () => {
            const byBrand = await getProducts("apple");
            const byName = await getProducts("galaxy s24");

            expect(byBrand.length).toBeGreaterThan(0);
            expect(byBrand.every((phone) => phone.brand === "Apple")).toBe(true);
            expect(byName.map((phone) => phone.id)).toEqual(["SMG-S24U"]);
        });

        it("should filter by brand", async () => {
            const samsung = await getProducts(undefined, "Samsung");

            expect(samsung.length).toBeGreaterThan(0);
            expect(samsung.every((phone) => phone.brand === "Samsung")).toBe(
                true,
            );
        });

        it("should return an empty list when nothing matches", async () => {
            expect(await getProducts("nokia 3310")).toEqual([]);
        });
    });

    describe("getBrands", () => {
        it("should return each brand once, sorted", async () => {
            const brands = await getBrands();

            expect(brands).toEqual([...new Set(brands)].sort());
            expect(brands).toContain("Apple");
        });
    });

    describe("getProductById", () => {
        it("should return a product with its details", async () => {
            const product = await getProductById("SMG-S24U");

            expect(product?.name).toBe("Galaxy S24 Ultra");
            expect(product?.colorOptions.length).toBeGreaterThan(0);
        });

        it("should return undefined if product is not found", async () => {
            expect(await getProductById("999")).toBeUndefined();
        });
    });
});
