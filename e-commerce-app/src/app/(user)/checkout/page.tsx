"use client";
export const dynamic = "force-dynamic";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart, getTotalPrice, clearCart } = useCartStore();
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (cart.length === 0) {
      router.push("/cart");
    }
  }, [cart, router]);

  if (cart.length === 0) {
    return null;
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim()) return alert("Please enter your shipping address!");

    setLoading(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          totalAmount: getTotalPrice(),
          shippingAddress: address,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("🎉 Order Successfully Placed!");
        clearCart(); // Order hone ke baad cart saaf
        router.push("/profile"); // User profile page par send karein jahan status track hoga
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      alert("Order placement failed. Check connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Checkout Process</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Shipping Form */}
        <form onSubmit={handlePlaceOrder} className="space-y-6 bg-white p-6 border rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold text-gray-700">Shipping Details</h2>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Full Delivery Address</label>
            <textarea
              rows={4}
              placeholder="Ghar ka address, city, phone number likhein..."
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white py-3 rounded-lg font-semibold transition ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {loading ? "Placing Order..." : "Confirm & Place Order (COD)"}
          </button>
        </form>

        {/* Short Summary */}
        <div className="bg-gray-50 p-6 border rounded-xl h-fit">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Items Summary</h2>
          <div className="max-h-60 overflow-y-auto space-y-3 mb-4 border-b pb-4">
            {cart.map((item) => (
              <div key={item._id} className="flex justify-between items-center text-sm">
                <span className="text-gray-600 truncate max-w-[180px]">{item.title} <b className="text-gray-400">x{item.quantity}</b></span>
                <span className="font-semibold text-gray-800">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center text-lg font-bold text-gray-800">
            <span>Total to Pay:</span>
            <span className="text-blue-600">${getTotalPrice()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}