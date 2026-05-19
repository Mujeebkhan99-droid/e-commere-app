"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";

export default function ProductDetail({ product }: { product: any }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
          <p className="text-sm text-gray-500 mt-2">Category: {product.category}</p>
        </div>
        <Link href="/products" className="text-blue-600 font-semibold hover:text-blue-800">
          ← Back to Products
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
          <img
            src={product.images?.[0] || "https://via.placeholder.com/800x600"}
            alt={product.title}
            className="w-full h-[420px] object-cover"
          />
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-3">Product Details</h2>
            <p className="text-gray-600 leading-7">{product.description}</p>
          </div>
        </div>

        <div className="space-y-6 rounded-3xl border bg-white p-6 shadow-sm">
          <div>
            <p className="text-sm text-gray-500">Price</p>
            <p className="text-3xl font-bold text-blue-600">${product.price}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-gray-500">Stock</p>
            <p className={`text-sm font-semibold ${product.stock > 0 ? "text-green-700" : "text-red-600"}`}>
              {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
            </p>
          </div>
          <button
            type="button"
            disabled={product.stock === 0}
            onClick={() => addToCart(product)}
            className={`w-full rounded-xl px-5 py-3 text-sm font-semibold text-white transition ${
              product.stock === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {product.stock === 0 ? "Sold Out" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
