import ProductCard from "@/components/user/ProductCard";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

export const dynamic = "force-dynamic";

// Yeh function database se products fetch karega
async function getProducts() {
  await connectDB();
  // Hum database se saare products le kar aa rahe hain
  const products = await Product.find({}).lean();
  return products;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">All Products</h1>
        
        {/* Search & Filters Placeholder (As per image_5851be.jpg) */}
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select className="border px-4 py-2 rounded-lg">
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Clothing</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          No products found. Add some from the Admin panel!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product: any) => (
            <ProductCard key={product._id.toString()} product={JSON.parse(JSON.stringify(product))} />
          ))}
        </div>
      )}
    </div>
  );
}