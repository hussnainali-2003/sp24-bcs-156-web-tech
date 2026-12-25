const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: "Product name is required", trim: true },
  price: { type: Number, required: "Price is required", min: [0, "Price cannot be below 0"] },
  category: {
    type: String,
    required: "Category is required",
    enum: {
      values: ["Sedan", "SUV", "Truck", "Sports"],
      message: "Category must be Sedan, SUV, Truck or Sports"
    }
  },
  image: { type: String, default: "/images/vehicle-1.jpg" },
  description: { type: String, default: "" },
  stock: { type: Number, min: [0, "Stock cannot be below 0"], default: 10 }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
