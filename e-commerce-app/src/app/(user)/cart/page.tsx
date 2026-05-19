"use client";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCartStore();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center my-20">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Aapka Cart Khaali Hai!</h2>
        <p className="text-gray-500 mb-6">Shopping shuru karne ke liye niche button par click karein.</p>
        <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          View Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Items List */}
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
        {cart.map((item) => (
          <div key={item._id} className="flex items-center gap-4 bg-white border p-4 rounded-xl shadow-sm">
            <img 
              src={item.images?.[0] || "https://via.placeholder.com/150"} 
              alt={item.title} 
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-gray-800 truncate">{item.title}</h3>
              <p className="text-blue-600 font-bold mt-1">${item.price}</p>
            </div>
            
            {/* Quantity Control */}
            <div className="flex items-center gap-2 border rounded-lg p-1 bg-gray-50">
              <button 
                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                className="px-2 py-1 text-gray-600 hover:bg-gray-200 rounded"
              >
                -
              </button>
              <span className="w-8 text-center font-medium">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                className="px-2 py-1 text-gray-600 hover:bg-gray-200 rounded"
              >
                +
              </button>
            </div>

            {/* Remove Button */}
            <button 
              onClick={() => removeFromCart(item._id)}
              className="text-red-500 hover:text-red-700 font-medium text-sm p-2"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Order Summary Box */}
      <div className="bg-gray-50 border p-6 rounded-xl h-fit shadow-sm">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        <div className="space-y-3 text-gray-600 border-b pb-4 mb-4">
          <div className="flex justify-between">
            <span>Total Items:</span>
            <span className="font-semibold">{cart.reduce((total, item) => total + item.quantity, 0)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span className="text-green-600 font-semibold">FREE</span>
          </div>
        </div>
        <div className="flex justify-between text-lg font-bold text-gray-800 mb-6">
          <span>Total Amount:</span>
          <span>${getTotalPrice()}</span>
        </div>
        <Link href="/checkout" className="block text-center bg-blue-600 text-white w-full py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}