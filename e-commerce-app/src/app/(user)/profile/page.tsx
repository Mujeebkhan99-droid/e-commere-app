"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const response = await fetch("/api/orders");
        if (response.status === 401) {
          router.push("/login");
          return;
        }
        const data = await response.json();
        if (response.ok) setOrders(data);
      } catch (error) {
        console.error("Orders load nahi ho sakay", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, [router]);

  if (loading) return <div className="text-center py-20 font-medium">Orders loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">My Profile</h1>
      <p className="text-gray-500 mb-8">Apne purane aur current orders ka status yahan track karein.</p>

      <h2 className="text-xl font-bold mb-4 text-gray-700">Order History ({orders.length})</h2>

      {orders.length === 0 ? (
        <div className="border border-dashed p-12 text-center rounded-xl text-gray-400">
          Aapne abhi tak koi order place nahi kiya.
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order: any) => (
            <div key={order._id} className="bg-white border rounded-xl shadow-sm p-6">
              <div className="flex flex-wrap justify-between items-center border-b pb-4 mb-4 gap-2">
                <div>
                  <p className="text-xs text-gray-400">ORDER ID</p>
                  <p className="font-mono text-sm text-gray-700">{order._id}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">PLACED ON</p>
                  <p className="text-sm font-medium text-gray-700">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">TOTAL AMOUNT</p>
                  <p className="text-sm font-bold text-blue-600">${order.totalAmount}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">STATUS</p>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    order.status === "Delivered" ? "bg-green-100 text-green-700" :
                    order.status === "Shipped" ? "bg-blue-100 text-blue-700" :
                    order.status === "Processing" ? "bg-yellow-100 text-yellow-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Shipping Address:</p>
                <p className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">{order.shippingAddress}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}