import connectDB from "@/lib/db";
import Product from "@/models/Product";
import ProductDetail from "@/components/user/ProductDetail";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({ params }: { params: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = (await params) as { id: string };
  await connectDB();
  const product = await Product.findById(id).lean();

  if (!product) {
    notFound();
  }

  return <ProductDetail product={JSON.parse(JSON.stringify(product))} />;
}
