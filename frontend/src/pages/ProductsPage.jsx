import { useState, useEffect } from "react";
import ProductForm from "../components/ProductForm";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import Notification from "../components/Notification";
import Pagination from "../components/Pagination";

const categories = ["Electronics", "Mobiles", "Other"];
const emptyForm = { name: "", productId: "", category: "", price: "", stock: "", rating: "", brand: "", description: "" };
const emptyFilters = { search: "", category: "", minPrice: "", maxPrice: "", sort: "newest" };

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState(emptyForm);
  const [filters, setFilters] = useState(emptyFilters);
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    loadProducts();
  }, [filters, page]);

  const loadProducts = async (pageNumber = page) => {
    setLoading(true);
    try {
      const query = new URLSearchParams({ ...filters, page: pageNumber });
      const res = await fetch(`/api/products?${query}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Load failed");
      setProducts(data.products);
      setTotalPages(data.totalPages);
    } catch (err) {
      setMessage(err.message);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const updateFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1);
  };

  const handleChange = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const err = {};
    ["name", "productId", "category", "price", "stock", "rating"].forEach((key) => {
      if (!form[key]) err[key] = "Required";
    });
    if (form.rating && (Number(form.rating) < 1 || Number(form.rating) > 5)) err.rating = "1–5";
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) return setErrors(err);

    setMessage("Saving...");
    setMessageType("loading");

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          stock: Number(form.stock),
          rating: Number(form.rating),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      setMessage("Product added");
      setMessageType("success");
      setForm(emptyForm);
      setShowForm(false);
      setPage(1);
      loadProducts(1);
    } catch (err) {
      setMessage(err.message);
      setMessageType("error");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;

    try {
      await fetch(`/api/products/${id}`, { method: "DELETE" });
      loadProducts();
    } catch {
      setMessage("Delete failed");
      setMessageType("error");
    }
  };

  const resetFilters = () => {
    setFilters(emptyFilters);
    setPage(1);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setErrors({});
  };

  return (
    <div className="container py-4">
      <div className="align-items-start align-items-md-center mb-3">
        <header className="mb-0">
          <h2 className="">Product Manager</h2>
        
        <button className="btn btn-secondary btn-sm" style={{ fontSize: "0.85rem", minWidth: 130 }} onClick={() => setShowForm((value) => !value)}>
          {showForm ? "Close" : "Add Product"}
        </button>
        </header>
      </div>

      <main>
        <Notification message={message} type={messageType} />

        {showForm && (
          <ProductForm categories={categories} form={form} errors={errors} onChange={handleChange} onSubmit={handleSubmit} onReset={resetForm} />
        )}

        <Filters categories={categories} filters={filters} onChange={updateFilter} onReset={resetFilters} />

        {loading ? (
          <div className="empty">Loading products…</div>
        ) : products.length === 0 ? (
          <div className="empty">No products available.</div>
        ) : (
          <div className="cards row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-4">
            {products.map((product) => (
              <div key={product._id} className="col">
                <ProductCard product={product} onDelete={handleDelete} />
              </div>
            ))}
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </main>
    </div>
  );
}
