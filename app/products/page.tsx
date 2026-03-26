"use client"

import Link from "next/link";
import { products } from "../../dummy-data/products";
import ProductCard from "../../components/ProductCard";
import { useState } from "react";
import { Product } from "../../types/product";
import Cart from "@/components/Cart";
import { useCart } from "@/app/hooks/useCart";
import { useFilterProducts } from "@/app/hooks/useFilterproducts";

export default function Products() {
    const { filteredProducts, setSearch, search } = useFilterProducts();
    const { addToCart, cartItems, cartItemCount } = useCart();

    return (
        <div>
            <Cart cart={cartItems} cartItemCount={cartItemCount}/>
            <h1>Products</h1>
            <h2>Item count in cart: {cartItemCount}</h2>
            <input placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />

            <div className="grid">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} 
                        setCartItemCount={() => addToCart(product)}/>
                ))}
            </div>
            {filteredProducts.length===0 && <p>No products found</p>}

            <Link href="/products/2">Product 2</Link>
        </div>
    );
}