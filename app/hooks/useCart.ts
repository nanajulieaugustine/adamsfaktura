"use client"
import { products } from "@/dummy-data/products";
import { useState } from "react";
import { Product } from "@/types/product";


export function useCart(){
    const [cartItemCount, setCartItemCount] = useState(0); // 
    const [cartItems, setCartItems] = useState([] as Product[])

     const addToCart = (product: Product) =>  {
            setCartItemCount(cartItemCount => cartItemCount+1);
            setCartItems([...cartItems, product])
        }

    const total = cartItems.reduce((sum, p) => sum + p.price, 0);

    const removeFromCart = (product: Product) => {
            setCartItemCount(cartItemCount => cartItemCount-1);
            setCartItems(cartItems.filter(item => item.id !== product.id))
        }

    return {
        total,
        addToCart,
        cartItems,
        cartItemCount,
        removeFromCart,
    }
}