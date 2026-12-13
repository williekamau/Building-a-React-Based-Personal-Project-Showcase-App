
import { Link } from "react-router-dom";

function ProductCard({ product, onDelete }) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image || "https://placehold.co/400x300?text=No+Image"}
          alt={product.name}
          className="product-image"
          onError={(event) => {
            event.currentTarget.src =
              "https://placehold.co/400x300?text=Image+Unavailable";
          }}
        />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>
          <strong>Category:</strong> {product.category}
        </p>

        <p>{product.description}</p>

        <p>
          <strong>Price:</strong> KES{" "}
          {Number(product.price).toLocaleString()}
        </p>

        <p>
          <strong>Quantity:</strong> {product.quantity}
        </p>
      </div>

      <div className="product-actions">
        <Link
          to={`/products/${product.id}/edit`}
          className="edit-button"
        >
          Edit
        </Link>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(product.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
