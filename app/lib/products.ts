import { Product } from "@/types/product";

export async function getProducts() {
    try {
        const res = await fetch(("https://async-adamsfaktura.onrender.com/products"),{
            cache: "no-store",
        })

        if (!res.ok) {
            throw new Error("Failed to fetch products", { cause: res.status });
        }

        const data = await res.json();
        return data as Product[];

    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}