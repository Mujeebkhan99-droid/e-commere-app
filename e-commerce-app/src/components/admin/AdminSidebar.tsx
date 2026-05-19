"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Inventory Control", href: "/admin/inventory" },
    { name: "Order Management", href: "/admin/orders" },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-5 flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold tracking-wider text-blue-400">ADMIN PANEL</h1>
        <p className="text-xs text-gray-400 mt-1">E-Commerce Management</p>
      </div>
      <nav className="flex flex-col gap-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`p-3 rounded-lg text-sm font-medium transition ${
                isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}