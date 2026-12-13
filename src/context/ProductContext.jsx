import useProducts from "../hooks/useProducts";
import { ProductContext } from "./ProductContext.js";

export function ProductProvider({ children }) {
  const productData = useProducts();

  return (
    <ProductContext.Provider value={productData}>
      {children}
    </ProductContext.Provider>
  );
}