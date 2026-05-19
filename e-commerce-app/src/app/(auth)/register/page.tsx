"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return alert("Sari fields fill karein!");

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("🎉 Registration Successful! Ab aap login kar sakte hain.");
        router.push("/login");
      } else {
        alert(data.message || "Registration failed!");
      }
    } catch (error) {
      alert("Kuch galti hui. Dubara try karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Create Account</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
          <input 
            type="text" placeholder="John Doe" className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={name} onChange={(e) => setName(e.target.value)} required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">Email Address</label>
          <input 
            type="email" placeholder="john@example.com" className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={email} onChange={(e) => setEmail(e.target.value)} required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">Password</label>
          <input 
            type="password" placeholder="••••••••" className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={password} onChange={(e) => setPassword(e.target.value)} required
          />
        </div>

        <button 
          type="submit" disabled={loading}
          className={`w-full text-white p-3 rounded-lg font-bold transition ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {loading ? "Registering..." : "Sign Up"}
        </button>

        <p className="text-sm text-center text-gray-500 mt-4">
          Pehle se account hai?{" "}
          <Link href="/login" className="text-blue-600 font-semibold hover:underline">
            Login karein
          </Link>
        </p>
      </form>
    </div>
  );
}