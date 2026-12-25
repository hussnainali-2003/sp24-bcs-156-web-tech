const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");
const router = express.Router();

router.get("/admin/login", (req, res) => {
  res.render("admin/login", { error: req.flash("error")[0] || null });
});

router.post("/admin/login", (req, res) => {
  if (req.body.password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect("/admin/products");
  }
  return res.status(401).render("admin/login", { error: "Invalid password" });
});

router.post("/admin/logout", requireAdmin, (req, res) => {
  req.session.destroy(() => res.redirect("/admin/login"));
});

router.use("/admin", requireAdmin);

router.get("/admin/products", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render("admin/products", { products, success: req.flash("success")[0] || null });
  } catch (error) {
    next(error);
  }
});

router.get("/admin/products/new", (req, res) => {
  res.render("admin/new-product", { product: {}, errors: [], success: null });
});

router.post("/admin/products", async (req, res, next) => {
  try {
    await Product.create(req.body);
    req.flash("success", "Product created");
    res.redirect("/admin/products");
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(item => item.message);
      return res.status(422).render("admin/new-product", { product: req.body, errors, success: null });
    }
    next(error);
  }
});

router.get("/admin/products/:id/edit", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    res.render("admin/edit-product", { product, errors: [] });
  } catch (error) {
    next(error);
  }
});

router.post("/admin/products/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    }
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!product) return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    req.flash("success", "Product updated");
    res.redirect("/admin/products");
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(item => item.message);
      return res.status(422).render("admin/edit-product", {
        product: { ...req.body, _id: req.params.id },
        errors
      });
    }
    next(error);
  }
});

router.post("/admin/products/:id/delete", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    }
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).render("404", { title: "Product not found", message: "Product not found" });
    req.flash("success", "Product deleted");
    res.redirect("/admin/products");
  } catch (error) {
    next(error);
  }
});

module.exports = router;
