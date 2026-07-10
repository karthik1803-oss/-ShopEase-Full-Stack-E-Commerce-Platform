// Run with: npm run seed
// Populates the database with sample products and one admin account.
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

dotenv.config();
connectDB();

const sampleProducts = [
  {
    name: "Wireless Headphones",
    description: "Over-ear wireless headphones with noise cancellation and 30-hour battery life.",
    price: 2499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    stock: 25,
  },
  {
    name: "Running Shoes",
    description: "Lightweight running shoes with breathable mesh and cushioned sole.",
    price: 1899,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    stock: 40,
  },
  {
    name: "Smart Watch",
    description: "Fitness tracking smartwatch with heart rate monitor and notifications.",
    price: 3499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    stock: 15,
  },
  {
    name: "Backpack",
    description: "Water-resistant 25L backpack with laptop compartment.",
    price: 1299,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    stock: 30,
  },
  {
    name: "Cotton T-Shirt",
    description: "Premium 100% cotton t-shirt, available in multiple colors.",
    price: 499,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    stock: 100,
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable speaker with deep bass and 12-hour playback.",
    price: 1599,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    stock: 20,
  },
];

const seedData = async () => {
  try {
    await Product.deleteMany();

    const adminExists = await User.findOne({ email: "admin@shopease.com" });
    let admin = adminExists;
    if (!adminExists) {
      admin = await User.create({
        name: "Admin",
        email: "admin@shopease.com",
        password: "admin123",
        role: "admin",
      });
      console.log("Admin user created: admin@shopease.com / admin123");
    }

    const productsWithCreator = sampleProducts.map((p) => ({
      ...p,
      createdBy: admin._id,
    }));

    await Product.insertMany(productsWithCreator);

    console.log("Sample products seeded successfully");
    process.exit();
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
