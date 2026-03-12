const ProductCard = ({ product, products, setProducts }) => {

  const handleDelete = () => {
    const updatedProducts = products.filter(p => p.id !== product.id);
    setProducts(updatedProducts);
  };

  return (

    <div className="card">

      {/* PRODUCT IMAGE */}
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p className="price">Price: ${product.price}</p>

      <p className="category">Category: {product.category}</p>

      <p>Rating: ⭐ {product.rating?.rate}</p>

      {/* BUTTONS */}
      <div className="card-buttons">
        <button className="edit-btn">Edit</button>
        <button className="delete-btn" onClick={handleDelete}>Delete</button>
      </div>

    </div>

  );
};

export default ProductCard;