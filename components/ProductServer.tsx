import { getProducts } from "@/app/lib/products";
import ProductClient from "./ProductClient";

export async function ProductServer() {
    const products = await getProducts()

    return ( 
       <ProductClient products={products} />
     );
}
 
export default ProductServer;