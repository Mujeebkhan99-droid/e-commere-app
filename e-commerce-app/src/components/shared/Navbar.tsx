"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white shadow-md">
      <div className="text-xl font-bold">MyStore</div>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-blue-600">
          Products
        </Link>
        <Link href="/cart" className="text-sm font-medium text-gray-700 hover:text-blue-600">
          Cart
        </Link>
        {session?.user ? (
          <>
            <Link href="/profile" className="text-sm font-medium text-gray-700 hover:text-blue-600">
              Profile
            </Link>
            {session.user.role === "admin" && (
              <Link href="/admin/inventory" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                Admin
              </Link>
            )}
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition">
              Login
            </Link>
            <Link href="/register" className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}