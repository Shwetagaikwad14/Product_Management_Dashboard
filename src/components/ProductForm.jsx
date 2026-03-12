import { useState } from "react";
const ProductForm = ({ products, setProducts }) => {

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      title,
      price,
      category,
      rating
    };

    setProducts([newProduct, ...products]);

    setTitle("");
    setPrice("");
    setCategory("");
    setRating("");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>

      <h2>Add New Product List </h2>

      <input
        type="text"
        placeholder="Product Name"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e)=>setPrice(e.target.value)}
      />

      <select
        value={category}
        onChange={(e)=>setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option value="electronics">Electronics</option>
        <option value="accessories">Accessories</option>
        <option value="clothing">Clothing</option>
      </select>

      <input
        type="number"
        placeholder="Rating (1-5)"
        value={rating}
        onChange={(e)=>setRating(e.target.value)}
      />

      <button type="submit">Add Product</button>

    </form>
  );
};

export default ProductForm;