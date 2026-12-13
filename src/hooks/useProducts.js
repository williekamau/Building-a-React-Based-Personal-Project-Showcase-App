

import { useState, useEffect } from "react";

async function requestProducts(signal) {
  const response = await fetch(
    "http://localhost:3000/products",
    signal ? { signal } : {}
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  return response.json();
}

function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Initial fetch: synchronize with the external API.
  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const data = await requestProducts(controller.signal);

        if (!controller.signal.aborted) {
          setProducts(data);
          setError("");
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  // Refresh products after adding or editing.
  async function refreshProducts() {
    setLoading(true);

    try {
      const data = await requestProducts();
      setProducts(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Delete a product.
  async function deleteProduct(id) {
    const response = await fetch(
      `http://localhost:3000/products/${id}`,
      { method: "DELETE" }
    );

    if (!response.ok) {
      throw new Error("Failed to delete product.");
    }

    setProducts((previousProducts) =>
      previousProducts.filter((product) => product.id !== id)
    );
  }

  return {
    products,
    loading,
    error,
    deleteProduct,
    refreshProducts,
  };
}

export default useProducts;
