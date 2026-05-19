"use client";
import { useEffect, useState } from "react";
import ProductCard from "@/components/user/ProductCard";
import { IProduct } from "@/types/product";

export default function HomePage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Categories list definition
  const categories = ["All", "Electronics", "Clothing", "Shoes"];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Dynamic Query Parameters append kar rahe hain backend search ke liye
        const url = `/api/products?search=${search}&category=${selectedCategory}`;
        const res = await fetch(url);
        const data = await res.json();
        if (res.ok) setProducts(data);
      } catch (error) {
        console.error("Products fetch karne mein error:", error);
      } finally {
        setLoading(false);
      }
    };

    // Debouncing implementation taake har keystroke par API hit na ho
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [search, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Banner Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 sm:p-12 text-white mb-10 shadow-md">
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Welcome to E-Shop</h1>
        <p className="text-blue-100 text-lg max-w-md">Discover premium quality products with elite performance and fast delivery.</p>
      </div>

      {/* Filter & Search Bar Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white p-4 rounded-xl border shadow-sm">
        {/* Search Input Box */}
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search products by title..."
            className="w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition ${
                selectedCategory === category
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid View Container */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500 font-medium text-lg animate-pulse">Loading amazing products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 border border-dashed rounded-2xl bg-gray-50">
          <h3 className="text-xl font-bold text-gray-700 mb-1">No Products Found</h3>
          <p className="text-gray-500 text-sm">Aapki selected filters ke mutabiq koi items match nahi huay.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}