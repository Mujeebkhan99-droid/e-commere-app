import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AuthProvider from "@/components/shared/AuthProvider";
import Navbar from "@/components/shared/Navbar";
import "./globals.css";

// Google Font implementation for premium typography
const inter = Inter({ subsets: ["latin"] });

// SEO Optimization Metadata Matrix
export const metadata: Metadata = {
  title: "E-Shop | Premium E-Commerce Platform",
  description: "Discover quality items with rapid order fullfilment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen text-gray-900 antialiased`}>
        {/* 1. NextAuth Session Memory Wrapper */}
        <AuthProvider>
          
          {/* 2. Global Header Component */}
          <Navbar />
          
          {/* 3. Core Pages View Engine */}
          <main className="min-h-[calc(100vh-68px)]">
            {children}
          </main>
          
          {/* Footer Component (Optional, Design layout placeholder) */}
          <footer className="bg-white border-t py-6 text-center text-xs text-gray-400 mt-20">
            © {new Date().getFullYear()} E-Shop Inc. All rights reserved.
          </footer>

        </AuthProvider>
      </body>
    </html>
  );
}