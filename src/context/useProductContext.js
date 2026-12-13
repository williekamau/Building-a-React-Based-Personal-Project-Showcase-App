
import { useContext } from "react";
import { ProductContext } from "./ProductContext.js";

export function useProductContext() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useProductContext must be used inside a ProductProvider."
    );
  }

  return context;
}
