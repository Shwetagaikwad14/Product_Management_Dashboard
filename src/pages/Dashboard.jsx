import { useState } from "react";
import useProducts from "../hooks/userProducts";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import ProductForm from "../components/ProductForm";
import Pagination from "../components/Pagination";
import FilterBar from "../components/FilterBar";
import "./Dashboard.css";

const Dashboard = () => {

  const { products, setProducts, loading, error } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 10;

  /* SEARCH + FILTER */

  const filteredProducts = products
    .filter(product =>
      product.title?.toLowerCase().includes(search.toLowerCase())
    )
    .filter(product => {
      if (category === "All") return true;
      return product.category === category;
    });

  /* PAGINATION */

  const indexLast = currentPage * productsPerPage;
  const indexFirst = indexLast - productsPerPage;

  const currentProducts = filteredProducts.slice(indexFirst, indexLast);

  if (loading) return <p className="status">Loading products...</p>;
  if (error) return <p className="status">{error}</p>;

  return (
    <div className="dashboard">

      <h1>Product Management Dashboard</h1>

      {/* SEARCH + FILTER */}

      <div className="toolbar">
        <SearchBar search={search} setSearch={setSearch} />
        <FilterBar category={category} setCategory={setCategory} />
      </div>

      {/* ADD PRODUCT FORM */}

      <div className="form-container">
        <ProductForm products={products} setProducts={setProducts} />
      </div>

      {/* PRODUCT GRID */}

      <div className="product-grid">
        {currentProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            products={products}
            setProducts={setProducts}
          />
        ))}
      </div>

      {/* PAGINATION */}

      <Pagination
        totalProducts={filteredProducts.length}
        productsPerPage={productsPerPage}
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
};

export default Dashboard;