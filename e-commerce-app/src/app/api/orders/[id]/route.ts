import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import { auth } from "@/lib/auth";

export const PUT = auth(async (req, { params }: { params?: Promise<Record<string, string | string[] | undefined>> }) => {
  try {
    const session = req.auth;
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized Admin Only" }, { status: 403 });
    }

    await connectDB();
    const { status } = await req.json();
    const { id: orderId } = (await params) as { id: string };

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(updatedOrder, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Status update failed" }, { status: 500 });
  }
});