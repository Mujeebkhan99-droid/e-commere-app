"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";

export default function ProductCard({ product }: { product: any }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="h-48 bg-gray-200">
        <img
          src={product.images?.[0] || "https://via.placeholder.com/300"}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg truncate">{product.title}</h3>
        <p className="text-gray-500 text-sm mb-2 truncate">{product.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xl font-bold text-blue-600">${product.price}</span>
          <div className="flex items-center gap-2">
            <Link
              href={`/products/${product._id}`}
              className="text-sm font-semibold text-slate-700 hover:text-blue-600"
            >
              View
            </Link>
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}