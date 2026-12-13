
import { useState } from "react";
import { useProductContext } from "../context/useProductContext";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import "./Products.css";

function Products() {
  const {
    products,
    loading,
    error,
    deleteProduct,
  } = useProductContext();

  const [searchTerm, setSearchTerm] = useState("");

  // Filter products by name or category
  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase();

    return (
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );
  });

  // Delete a product
  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p className="error-message">Error: {error}</p>;
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Browse and manage your ElectroHub products.</p>
      </div>

      <SearchBar
        searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
    />

      {filteredProducts.length === 0 ? (
        <p className="empty-message">No products found.</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
