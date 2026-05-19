import connectDB from "@/lib/db";
import Product from "@/models/Product";
import ProductForm from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

async function getInventory() {
  await connectDB();
  return await Product.find({}).sort({ createdAt: -1 }).lean();
}

export default async function InventoryPage() {
  const products = await getInventory();

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Inventory Management</h1>
        <p className="text-gray-500 mt-2">Admin panel se products add, update aur stock track karein.</p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <div className="bg-white shadow-md rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 border-b">Product Name</th>
                  <th className="p-4 border-b">Price</th>
                  <th className="p-4 border-b">Stock</th>
                  <th className="p-4 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item: any) => (
                  <tr key={item._id.toString()} className="hover:bg-gray-50">
                    <td className="p-4 border-b font-medium">{item.title}</td>
                    <td className="p-4 border-b">${item.price}</td>
                    <td className="p-4 border-b">
                      <span className={`px-2 py-1 rounded text-sm ${item.stock < 5 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {item.stock} in stock
                      </span>
                    </td>
                    <td className="p-4 border-b text-sm text-blue-600">
                      <span className="cursor-pointer hover:underline">Edit</span>
                      <span className="mx-2">|</span>
                      <span className="cursor-pointer hover:underline text-red-600">Delete</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6">
          <ProductForm onProductAdded={() => {}} />
        </div>
      </div>
    </div>
  );
}