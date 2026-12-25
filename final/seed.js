require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  { name: "Model S", price: 89990, category: "Sedan", image: "/images/vehicle-1.jpg", description: "A premium electric sedan with impressive range and acceleration.", stock: 8 },
  { name: "Model 3", price: 42490, category: "Sedan", image: "/images/vehicle-2.jpg", description: "Tesla's accessible sedan with a clean interior and long-range capability.", stock: 3 },
  { name: "Model X", price: 99990, category: "SUV", image: "/images/vehicle-3.jpg", description: "A spacious all-electric SUV with advanced safety and Falcon Wing doors.", stock: 0 },
  { name: "Model Y", price: 44990, category: "SUV", image: "/images/vehicle-4.jpg", description: "A versatile crossover built for everyday comfort and electric performance.", stock: 5 },
  { name: "Cybertruck", price: 79990, category: "Truck", image: "/images/vehicle-5.jpg", description: "An angular electric pickup engineered for strength and utility.", stock: 2 },
  { name: "Tesla Semi", price: 150000, category: "Truck", image: "/images/vehicle-6.jpg", description: "An electric heavy-duty truck designed for efficient commercial hauling.", stock: 10 },
  { name: "Roadster", price: 200000, category: "Sports", image: "/images/vehicle-1.jpg", description: "Tesla's high-performance electric roadster concept.", stock: 1 },
  { name: "Model S Plaid", price: 124990, category: "Sedan", image: "/images/vehicle-1.jpg", description: "A high-performance luxury sedan with rapid acceleration.", stock: 6 },
  { name: "Cybertruck AWD", price: 99990, category: "Truck", image: "/images/vehicle-5.jpg", description: "An all-wheel-drive Cybertruck for all-road capability.", stock: 4 }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("Seeded 9 products");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
