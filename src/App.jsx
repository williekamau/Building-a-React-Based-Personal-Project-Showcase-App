import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import ProductDetails from "./pages/ProductDetails";
import EditProduct from "./pages/EditProduct";

import "./App.css";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/products" element={<Products />} />

          <Route path="/add-product" element={<AddProduct />} />

          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />
          <Route
           path="/products/:id/edit"
          element={<EditProduct />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;