"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProductForm({ onProductAdded }: { onProductAdded?: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState(""); // Ek single image URL input ke liye
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !price || !category || !stock) {
      return alert("Sari zaroori fields fill karein!");
    }

    setLoading(true);
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price: Number(price),
          category,
          stock: Number(stock),
          images: imageUrl ? [imageUrl] : ["https://via.placeholder.com/300"], // Fallback image agar URL khali ho
        }),
      });

      if (response.ok) {
        alert("🎉 Product Inventory mein add ho gaya!");
        setTitle("");
        setDescription("");
        setPrice("");
        setCategory("");
        setStock("");
        setImageUrl("");
        onProductAdded?.();
        router.refresh();
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Product add karne mein nakami hui.");
      }
    } catch (error) {
      alert("Network error! Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 border rounded-xl shadow-sm space-y-4 max-w-xl">
      <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Add New Product</h3>
      
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Product Title</label>
        <input 
          type="text" placeholder="e.g., Wireless Headphones" className="w-full p-2 border rounded text-sm outline-none focus:ring-1 focus:ring-blue-500"
          value={title} onChange={(e) => setTitle(e.target.value)} required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
        <textarea 
          rows={3} placeholder="Product ki details likhein..." className="w-full p-2 border rounded text-sm outline-none focus:ring-1 focus:ring-blue-500"
          value={description} onChange={(e) => setDescription(e.target.value)} required
        ></textarea>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Price ($)</label>
          <input 
            type="number" placeholder="99" className="w-full p-2 border rounded text-sm outline-none focus:ring-1 focus:ring-blue-500"
            value={price} onChange={(e) => setPrice(e.target.value)} required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Stock Quantity</label>
          <input 
            type="number" placeholder="50" className="w-full p-2 border rounded text-sm outline-none focus:ring-1 focus:ring-blue-500"
            value={stock} onChange={(e) => setStock(e.target.value)} required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
        <select 
          className="w-full p-2 border rounded text-sm bg-white outline-none focus:ring-1 focus:ring-blue-500"
          value={category} onChange={(e) => setCategory(e.target.value)} required
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Shoes">Shoes</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Product Image URL (Optional)</label>
        <input 
          type="text" placeholder="https://example.com/image.jpg" className="w-full p-2 border rounded text-sm outline-none focus:ring-1 focus:ring-blue-500"
          value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
        />
      </div>

      <button
        type="submit" disabled={loading}
        className={`w-full text-white py-2.5 rounded-lg text-sm font-semibold transition ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
      >
        {loading ? "Saving Product..." : "Save Product to Inventory"}
      </button>
    </form>
  );
}