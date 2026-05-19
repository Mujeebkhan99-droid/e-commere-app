import { IProduct } from "./product";

export interface IOrderItem {
  product: IProduct | string;
  quantity: number;
}

export interface IOrder {
  _id: string;
  user: string;
  items: IOrderItem[];
  totalAmount: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered";
  shippingAddress: string;
  createdAt: string;
}