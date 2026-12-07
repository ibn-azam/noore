import OrdersClient from "@/components/dashboard/dashboardAdmin/orders/OrdersClient";
import MotionProvider from "@/components/motion/MotionProvider";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

async function getOrders() {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    
    const result = await auth.api.getToken({
      headers: await headers()
    });
    const token = result?.token;

    if (!token) {
      throw new Error("Authentication token not found. Please log in again.");
    }
    const response = await fetch(`${API_URL}/api/order`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch orders");
    }

    const data = await response.json();

    return data.orders || [];
  } catch (error) {
    console.error("Orders Fetch Error:", error);
    return null;
  }
}

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <MotionProvider>
      <OrdersClient initialOrders={orders || []} error={!orders} />
    </MotionProvider>
  );
}
