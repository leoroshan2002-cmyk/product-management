
export default function ProductForm(
    { categories, form, errors, onChange, onSubmit, onReset }) {
  return (
    <div className="form-box">
      <h2>Add New Product</h2>
      <form onSubmit={onSubmit}>
        <div className="form-grid row g-3">
          <div className="field">
            <label>Product Name</label>
            <input className="form-control" name="name" value={form.name} onChange={onChange} placeholder="Product name" />
          </div>
          <div className="field col-12 col-sm-6">
            <label>Product ID</label>
            <input className="form-control" name="productId" value={form.productId} onChange={onChange} placeholder="Product ID" />
          </div>
          <div className="field col-12 col-sm-6">
            <label>Category</label>
            <select className="form-select" name="category" value={form.category} onChange={onChange}>
              <option value="">Select...</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div className="field col-12 col-sm-6">
            <label>Price</label>
            <input
              className="form-control"
              type="number"
              name="price"
              value={form.price}
              onChange={onChange}
              placeholder="999"
              min="0"
            />
            {errors.price && <span className="err">{errors.price}</span>}
          </div>
          <div className="field col-12 col-sm-6">
            <label>Stock</label>
            <input
              className="form-control"
              type="number"
              name="stock"
              value={form.stock}
              onChange={onChange}
              placeholder="50"
              min="0"
            />
            {errors.stock && <span className="err">{errors.stock}</span>}
          </div>
          <div className="field col-12 col-sm-6">
            <label>Rating</label>
            <input
              className="form-control"
              type="number"
              name="rating"
              value={form.rating}
              onChange={onChange}
              placeholder="4.5"
              min="1"
              max="5"
              step="0.1"
            />
            {errors.rating && <span className="err">{errors.rating}</span>}
          </div>
          <div className="field col-12 col-sm-6">
            <label>Brand</label>
            <input className="form-control" name="brand" value={form.brand} onChange={onChange} placeholder="brand" />
          </div>
          <div className="field col-12">
            <label>Description</label>
            <textarea
              className="form-control"
              name="description"
              value={form.description}
              onChange={onChange}
              placeholder="Short description..."
              rows={3}
            />
          </div>
        </div>
        <div className="form-buttons d-flex flex-column flex-sm-row gap-2">
          <button type="submit" className="btn btn-primary">
            Add Product
          </button>
          <button type="button" className="btn btn-outline-secondary" onClick={onReset}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );

}
