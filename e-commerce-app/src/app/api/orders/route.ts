import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { auth } from "@/lib/auth";

// Checkout aur Order Placement
export const POST = auth(async (req) => {
  try {
    const session = req.auth;
    if (!session) return NextResponse.json({ message: "Please Login" }, { status: 401 });

    await connectDB();
    const { items, totalAmount, shippingAddress } = await req.json();

    // Inventory Stock update control logic
    for (const item of items) {
      const prod = await Product.findById(item._id);
      if (!prod || prod.stock < item.quantity) {
        return NextResponse.json({ message: `Product ${prod?.title || 'Unknown'} is out of stock!` }, { status: 400 });
      }
      prod.stock -= item.quantity;
      await prod.save();
    }

    const order = await Order.create({
      user: session.user.id,
      items: items.map((i: any) => ({ product: i._id, quantity: i.quantity })),
      totalAmount,
      shippingAddress,
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Order creation failed" }, { status: 500 });
  }
});

// Admin/User side Order lists fetcher
export const GET = auth(async (req) => {
  try {
    const session = req.auth;
    if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    await connectDB();
    if (session.user.role === "admin") {
      const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
      return NextResponse.json(orders);
    } else {
      const orders = await Order.find({ user: session.user.id }).sort({ createdAt: -1 });
      return NextResponse.json(orders);
    }
  } catch (error) {
    return NextResponse.json({ message: "Orders fetch error" }, { status: 500 });
  }
});