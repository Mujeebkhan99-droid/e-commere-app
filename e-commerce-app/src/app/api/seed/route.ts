import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectDB();

    // Pehle se agar koi purana khali data ho to clear karein
    await Product.deleteMany({});

    // Dummy Products Data
    const dummyProducts = [
      {
        title: "Wireless Bluetooth Headphones",
        description: "High-quality sound with noise cancellation and 40 hours of battery life.",
        price: 89,
        category: "Electronics",
        stock: 25,
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"],
      },
      {
        title: "Classic Leather Jacket",
        description: "Premium original leather jacket with a comfortable inner lining.",
        price: 150,
        category: "Clothing",
        stock: 15,
        images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"],
      },
      {
        title: "Running Sports Shoes",
        description: "Lightweight and breathable shoes designed for maximum comfort while running.",
        price: 65,
        category: "Shoes",
        stock: 30,
        images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"],
      },
      {
        title: "Smart Watch Series 7",
        description: "Waterproof smartwatch with heart rate monitor and fitness tracking features.",
        price: 199,
        category: "Electronics",
        stock: 10,
        images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"],
      }
    ];

    // Database mein data insert karein
    await Product.insertMany(dummyProducts);

    return NextResponse.json({ message: "Database Seeded Successfully! Products added." }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: "Seeding failed", error: error.message }, { status: 500 });
  }
}