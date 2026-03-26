"use client"
import { useState, useEffect } from "react";
import { Product } from "@/types/product";

const ProductClient = ( {products}: {products: Product[]} ) => {
    
    return ( 
        <ul>
            {products.map((product, index)=>(
                <li key={index}>
                    <h1>
                        {product.name}
                    </h1>
                    <p>
                    {product.price}
                    </p>
                    </li>
            ))}
        </ul>
     );
}
 
export default ProductClient;