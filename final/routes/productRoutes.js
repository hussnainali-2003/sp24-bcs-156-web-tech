const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const router = express.Router();

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.get("/", async (req, res, next) => {
  try {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const category = typeof req.query.category === "string" ? req.query.category : "";
    const sort = ["price_asc", "price_desc", "newest"].includes(req.query.sort) ? req.query.sort : "newest";
    const pageNumber = Number.parseInt(req.query.page, 10);
    const S = 4;

    const filter = {};
    if (q) filter.name = { $regex: escapeRegex(q), $options: "i" };
    if (category) filter.category = category;

    const sortValue = sort === "price_asc" ? { price: 1 }
      : sort === "price_desc" ? { price: -1 }
      : { createdAt: -1 };

    const total = await Product.countDocuments(filter);
    const lastPage = Math.max(1, Math.ceil(total / S));
    let page = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;
    if (page > lastPage) page = lastPage;

    const products = await Product.find(filter).sort(sortValue).skip((page - 1) * S).limit(S);
    const categories = await Product.distinct("category");

    res.render("index", {
      products,
      categories,
      q,
      category,
      sort,
      page,
      total,
      lastPage,
      lowStockThreshold: 4
    });
  } catch (error) {
    next(error);
  }
});

router.get("/products/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    }
    return res.render("product", { product, lowStockThreshold: 4 });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
