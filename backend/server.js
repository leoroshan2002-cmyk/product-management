const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/myapp")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err.message));
// schema 
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  productId: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  brand: String,
  description: String,
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);
const app = express();
app.use(cors(), express.json());

// API endpoints
app.get("/api/products", async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, minRating, sort, page = 1 } = req.query;
    const filter = {};
    if (search) filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } },
    ];
    if (category) filter.category = category;
    if (minPrice || maxPrice) filter.price = {
      ...(minPrice && { $gte: Number(minPrice) }),
      ...(maxPrice && { $lte: Number(maxPrice) }),
    };
    if (minRating) filter.rating = { $gte: Number(minRating) };
    const sortMap = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      rating_desc: { rating: -1 },
      name_asc: { name: 1 },
      newest: { createdAt: -1 },
    };
    const pageNumber = Number(page) || 1;
    const products = await Product.find(filter)
      .sort(sortMap[sort] || sortMap.newest)
      .skip((pageNumber - 1) * 5)
      .limit(5);
    const total = await Product.countDocuments(filter);
    res.json({ products, total, totalPages: Math.ceil(total / 5), page: pageNumber });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ error: "Product ID already exists" });
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 5000, () => console.log("Server running"));
