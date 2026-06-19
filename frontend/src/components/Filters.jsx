export default function Filters(
    { categories, filters, onChange, onReset }) {
  return (
    <div className="filters row gx-3 gy-3 align-items-end">
      <div className="field col-12 col-sm-6 col-md-4">
        <label>Search</label>
        <input
          className="form-control"
          value={filters.search}
          onChange={(event) => onChange("search", event.target.value)}
          placeholder="Search name or category..."
        />
      </div>
      <div className="field col-12 col-sm-6 col-md-4 col-lg-3">
        <label>Category</label>
        <select className="form-select" value={filters.category} onChange={(event) => onChange("category", event.target.value)}>
          <option value="">All</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div className="field col-12 col-sm-6 col-md-4 col-lg-2">
        <label>Min Price</label>
        <input
          className="form-control"
          type="number"
          value={filters.minPrice}
          onChange={(event) => onChange("minPrice", event.target.value)}
          placeholder="0"
          min="0"
        />
      </div>
      <div className="field col-12 col-sm-6 col-md-4 col-lg-2">
        <label>Max Price</label>
        <input
          className="form-control"
          type="number"
          value={filters.maxPrice}
          onChange={(event) => onChange("maxPrice", event.target.value)}
          placeholder="Any"
          min="0"
        />
      </div>
      <div className="field col-12 col-sm-6 col-md-4 col-lg-2">
        <label>Sort By</label>
        <select className="form-select" value={filters.sort} onChange={(event) => onChange("sort", event.target.value)}>
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="name_asc">Name: A → Z</option>
        </select>
      </div>
      <div className="field col-12 col-sm-6 col-md-4 col-lg-2 d-flex justify-content-end">
        <button type="button" className="btn btn-outline-secondary w-100" onClick={onReset}>
          Clear
        </button>
      </div>
    </div>
  );
  
}
