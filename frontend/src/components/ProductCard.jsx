export default function ProductCard(
    { product, onDelete }) {
  return (
    <div className="product-card h-100 p-3 d-flex flex-column justify-content-between">
      <span className="badge p-4">{product.category}</span>
      <h3>{product.name}</h3>
      <div className="price">₹{product.price.toLocaleString("en-IN")}</div>
      <div style={{ color: "#f59e0b", marginBottom: 6 }}>Rating: {product.rating}</div>
      <div className="info">ID: {product.productId}</div>
      {product.brand && <div className="info">Brand: {product.brand}</div>}
      <div className="info">Stock: {product.stock}</div>
      {product.description && <div className="desc">{product.description}</div>}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <small style={{ color: "#bbb" }}>{new Date(product.createdAt).toLocaleDateString("en-IN")}</small>
        <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(product._id)}>
          Delete
        </button>
      </div>
    </div>
  );

}
