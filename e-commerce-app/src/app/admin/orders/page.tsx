"use client";
import { useEffect, useState } from "react";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllOrders = async () => {
    try {
      const response = await fetch("/api/orders");
      const data = await response.json();
      if (response.ok) setOrders(data);
    } catch (error) {
      console.error("Admin orders load error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        alert("Status updated successfully!");
        fetchAllOrders(); // List refresh karne ke liye
      } else {
        alert("Failed to update status");
      }
    } catch (error) {
      alert("Error updating status");
    }
  };

  if (loading) return <div className="p-6 text-center font-medium">Loading panel orders...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Order Management</h1>
      <p className="text-gray-500 mb-6">Saray customers ke orders manage aur ship karein.</p>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-700 text-sm border-b">
            <tr>
              <th className="p-4 font-semibold">Customer</th>
              <th className="p-4 font-semibold">Order Details</th>
              <th className="p-4 font-semibold">Total</th>
              <th className="p-4 font-semibold">Current Status</th>
              <th className="p-4 font-semibold">Change Status</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm text-gray-600">
            {orders.map((order: any) => (
              <tr key={order._id} className="hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-semibold text-gray-800">{order.user?.name || "Deleted User"}</p>
                  <p className="text-xs text-gray-400">{order.user?.email}</p>
                </td>
                <td className="p-4 max-w-xs">
                  <p className="text-xs text-gray-400 font-mono mb-1">ID: {order._id}</p>
                  <p className="truncate text-gray-500">{order.shippingAddress}</p>
                </td>
                <td className="p-4 font-bold text-gray-800">${order.totalAmount}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    order.status === "Delivered" ? "bg-green-100 text-green-700" :
                    order.status === "Shipped" ? "bg-blue-100 text-blue-700" :
                    order.status === "Processing" ? "bg-yellow-100 text-yellow-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className="border rounded p-1 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}