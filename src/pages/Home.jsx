
import { useProductContext } from "../context/useProductContext";
import "./Home.css";

function Home() {
  const { products, loading, error } = useProductContext();

  // Calculate dashboard statistics
  const totalProducts = products.length;

  const totalCategories = new Set(
    products.map((product) => product.category)
  ).size;

  const totalStock = products.reduce(
    (total, product) =>
      total + Number(product.quantity || 0),
    0
  );

  const totalInventoryValue = products.reduce(
    (total, product) =>
      total +
      Number(product.price || 0) *
        Number(product.quantity || 0),
    0
  );

  const lowStockProducts = products.filter(
    (product) => Number(product.quantity) <= 5
  ).length;

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p className="error-message">Error: {error}</p>;
  }

  return (
    <div className="home-page">
      <h1>Welcome to ElectroHub!</h1>

      <p>
        Manage your electronics store from one
        convenient dashboard.
      </p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className="dashboard-card">
          <h3>Categories</h3>
          <p>{totalCategories}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Stock</h3>
          <p>{totalStock}</p>
        </div>

        <div className="dashboard-card">
          <h3>Inventory Value</h3>
          <p>KES {totalInventoryValue.toLocaleString()}</p>
        </div>

        <div className="dashboard-card">
          <h3>Low Stock Products</h3>
          <p>{lowStockProducts}</p>
        </div>

        <div className="dashboard-card">
          <h3>Store Status</h3>
          <p>Active</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
