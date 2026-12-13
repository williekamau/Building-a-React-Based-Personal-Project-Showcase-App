
import { useState, useId } from "react";
import { useNavigate } from "react-router-dom";
import { useProductContext } from "../context/useProductContext";
import "./AddProduct.css";

function AddProduct() {
  const navigate = useNavigate();
  const { refreshProducts } = useProductContext();
  const formId = useId();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:3000/products",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            price: Number(formData.price),
            quantity: Number(formData.quantity),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add product.");
      }

      await refreshProducts();
      navigate("/products");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="add-product-page">
      <h1>Add New Product</h1>

      <form onSubmit={handleSubmit} className="product-form">
        <label htmlFor={`${formId}-name`}>Product Name</label>
        <input
          id={`${formId}-name`}
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor={`${formId}-description`}>Description</label>
        <textarea
          id={`${formId}-description`}
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label htmlFor={`${formId}-category`}>Category</label>
        <select
          id={`${formId}-category`}
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="Computers">Computers</option>
          <option value="Phones">Phones</option>
          <option value="Accessories">Accessories</option>
          <option value="Audio">Audio</option>
          <option value="Other">Other</option>
        </select>

        <label htmlFor={`${formId}-price`}>Price (KES)</label>
        <input
          id={`${formId}-price`}
          name="price"
          type="number"
          min="0"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <label htmlFor={`${formId}-quantity`}>Quantity</label>
        <input
          id={`${formId}-quantity`}
          name="quantity"
          type="number"
          min="0"
          value={formData.quantity}
          onChange={handleChange}
          required
        />

        <label htmlFor={`${formId}-image`}>Product Image URL</label>
        <input
          id={`${formId}-image`}
          name="image"
          type="url"
          placeholder="https://example.com/product-image.jpg"
          value={formData.image}
          onChange={handleChange}
        />

        {formData.image && (
          <div className="image-preview">
            <p>Image Preview</p>
            <img
              src={formData.image}
              alt="Product preview"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>
        )}

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Adding Product..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
